import assert from "node:assert/strict";
import test from "node:test";
import handler from "./inbox.js";
import { formatAddressList, isPromotional } from "./inbox-utils.js";

function mockResponse() {
  return {
    headers: {},
    statusCode: 200,
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    }
  };
}

test("classifies mailing-list and bulk headers as promotional", () => {
  assert.equal(isPromotional(Buffer.from("List-Unsubscribe: <https://example.com/unsubscribe>\r\n")), true);
  assert.equal(isPromotional(Buffer.from("Precedence: bulk\r\n")), true);
  assert.equal(isPromotional(Buffer.from("X-YahooFilteredBulk: recipient@yahoo.com\r\n")), true);
});

test("keeps ordinary messages in the work-focused inbox", () => {
  assert.equal(isPromotional(Buffer.from("From: supplier@example.com\r\nSubject: Quote\r\n")), false);
});

test("formats sender addresses without adding empty entries", () => {
  assert.equal(
    formatAddressList([
      { name: "Supplier", address: "sales@example.com" },
      { name: "", address: "office@example.com" },
      { name: "", address: "" }
    ]),
    "Supplier <sales@example.com>, office@example.com"
  );
});

test("protects the inbox API behind Firebase verification", async () => {
  const authEnvironmentNames = [
    "FIREBASE_PROJECT_ID",
    "FIREBASE_SERVICE_ACCOUNT",
    "INBOX_ALLOWED_EMAILS",
    "YAHOO_EMAIL",
    "YAHOO_APP_PASSWORD"
  ];
  const previousValues = {
    ...Object.fromEntries(authEnvironmentNames.map(name => [name, process.env[name]]))
  };

  try {
    for (const name of authEnvironmentNames) delete process.env[name];
    const unconfiguredResponse = mockResponse();
    await handler({
      method: "GET",
      headers: { authorization: "Bearer fake-token" },
      query: {}
    }, unconfiguredResponse);
    assert.equal(unconfiguredResponse.statusCode, 503);

    const unauthorizedResponse = mockResponse();
    await handler({ method: "GET", headers: {}, query: {} }, unauthorizedResponse);
    assert.equal(unauthorizedResponse.statusCode, 401);
  } finally {
    for (const [name, value] of Object.entries(previousValues)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});
