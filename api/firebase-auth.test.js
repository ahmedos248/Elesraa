import assert from "node:assert/strict";
import test from "node:test";
import {
  authorizeInboxRequest,
  isInboxAccountAllowed
} from "../lib/firebase-auth.js";

const allowedEmails = ["hikalahmed10@gmail.com"];

test("only verified allowlisted Firebase accounts can access the inbox", () => {
  assert.equal(
    isInboxAccountAllowed({ email: "HIKALAHMED10@gmail.com", email_verified: true }, allowedEmails),
    true
  );
  assert.equal(
    isInboxAccountAllowed({ email: "hikalahmed10@gmail.com", email_verified: false }, allowedEmails),
    false
  );
  assert.equal(
    isInboxAccountAllowed({ email: "someone@example.com", email_verified: true }, allowedEmails),
    false
  );
});

test("authorizes a valid Firebase bearer token and rejects unapproved accounts", async () => {
  const config = {
    allowedEmails,
    auth: {
      async verifyIdToken(token, checkRevoked) {
        assert.equal(token, "firebase-token");
        assert.equal(checkRevoked, true);
        return { email: "hikalahmed10@gmail.com", email_verified: true };
      }
    }
  };

  assert.deepEqual(
    await authorizeInboxRequest({
      headers: { authorization: "Bearer firebase-token" }
    }, config),
    { status: 200, email: "hikalahmed10@gmail.com" }
  );

  const denied = await authorizeInboxRequest({
    headers: { authorization: "Bearer firebase-token" }
  }, {
    ...config,
    auth: {
      async verifyIdToken() {
        return { email: "someone@example.com", email_verified: true };
      }
    }
  });
  assert.deepEqual(denied, { status: 403, reason: "not-allowed" });

  const unverified = await authorizeInboxRequest({
    headers: { authorization: "Bearer firebase-token" }
  }, {
    ...config,
    auth: {
      async verifyIdToken() {
        return { email: "hikalahmed10@gmail.com", email_verified: false };
      }
    }
  });
  assert.deepEqual(unverified, { status: 403, reason: "email-unverified" });
});

test("rejects missing and invalid Firebase ID tokens", async () => {
  const config = {
    allowedEmails,
    auth: {
      async verifyIdToken() {
        const error = new Error("Invalid token");
        error.code = "auth/invalid-id-token";
        throw error;
      }
    }
  };

  assert.deepEqual(
    await authorizeInboxRequest({ headers: {} }, config),
    { status: 401, reason: "sign-in-required" }
  );
  assert.deepEqual(
    await authorizeInboxRequest({
      headers: { authorization: "Bearer invalid-token" }
    }, config),
    { status: 401, reason: "sign-in-required" }
  );
});
