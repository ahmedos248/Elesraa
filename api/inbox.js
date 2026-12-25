import { ImapFlow } from "imapflow";
import PostalMime from "postal-mime";
import { authorizeInboxRequest } from "../lib/firebase-auth.js";
import { formatAddressList, isPromotional } from "./inbox-utils.js";

const MAX_MESSAGES = 30;
const MAX_SOURCE_BYTES = 512 * 1024;
const MAX_BODY_CHARACTERS = 20000;

function sendJson(response, status, body) {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  return response.status(status).json(body);
}

function createClient() {
  return new ImapFlow({
    host: "imap.mail.yahoo.com",
    port: 993,
    secure: true,
    auth: {
      user: process.env.YAHOO_EMAIL,
      pass: process.env.YAHOO_APP_PASSWORD
    },
    logger: false,
    disableAutoIdle: true,
    connectionTimeout: 12000,
    greetingTimeout: 12000,
    socketTimeout: 20000
  });
}

function toIsoDate(...values) {
  for (const value of values) {
    if (!value) continue;

    const date = value instanceof Date ? value : new Date(value);
    if (!Number.isNaN(date.getTime())) return date.toISOString();
  }

  return null;
}

function messageSummary(message) {
  const envelope = message.envelope || {};

  return {
    uid: message.uid,
    subject: envelope.subject || "",
    from: formatAddressList(envelope.from),
    date: toIsoDate(message.internalDate, envelope.date),
    seen: message.flags?.has("\\Seen") || false,
    isPromotional: isPromotional(message.headers || Buffer.alloc(0))
  };
}

export default async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return sendJson(response, 405, { error: "Method not allowed." });
  }

  let access;
  try {
    access = await authorizeInboxRequest(request);
  } catch (error) {
    console.error("Firebase inbox authorization failed:", error instanceof Error ? error.name : "Unknown error");
    return sendJson(response, 503, { error: "Could not verify inbox access. Try again later." });
  }

  if (access.status !== 200) {
    const statusMessage = access.status === 401
      ? "Sign in with an authorized account."
      : access.status === 403
        ? "This account is not authorized to access the inbox."
        : "Firebase inbox authentication is not configured.";
    return sendJson(response, access.status, { error: statusMessage });
  }

  if (!process.env.YAHOO_EMAIL || !process.env.YAHOO_APP_PASSWORD) {
    return sendJson(response, 503, { error: "Yahoo inbox credentials are not configured." });
  }

  const rawUid = request.query?.uid;
  const uid = rawUid === undefined ? undefined : Number(rawUid);
  if (rawUid !== undefined && (typeof rawUid !== "string" || !/^\d+$/.test(rawUid) || !Number.isSafeInteger(uid) || uid < 1)) {
    return sendJson(response, 400, { error: "Invalid message ID." });
  }

  const client = createClient();
  let mailboxLock;

  try {
    await client.connect();
    mailboxLock = await client.getMailboxLock("INBOX", { readOnly: true });

    if (uid !== undefined) {
      const message = await client.fetchOne(
        String(uid),
        {
          uid: true,
          envelope: true,
          internalDate: true,
          size: true,
          source: { maxLength: MAX_SOURCE_BYTES }
        },
        { uid: true }
      );

      if (!message || !message.source) {
        return sendJson(response, 404, { error: "Message not found." });
      }

      const parsed = await PostalMime.parse(message.source, {
        maxNestingDepth: 30,
        maxPartCount: 100,
        maxRfc822NestingDepth: 1
      });
      const body = (parsed.text || "").slice(0, MAX_BODY_CHARACTERS);
      const parsedFrom = parsed.from && "address" in parsed.from
        ? [parsed.from]
        : message.envelope?.from;

      return sendJson(response, 200, {
        uid: message.uid,
        subject: parsed.subject || message.envelope?.subject || "",
        from: formatAddressList(parsedFrom),
        date: toIsoDate(parsed.date, message.internalDate, message.envelope?.date),
        body,
        isTruncated: message.size > MAX_SOURCE_BYTES || (parsed.text || "").length > MAX_BODY_CHARACTERS
      });
    }

    const total = client.mailbox?.exists || 0;
    const firstSequence = Math.max(1, total - MAX_MESSAGES + 1);
    const messages = [];

    if (total > 0) {
      for await (const message of client.fetch(`${firstSequence}:*`, {
        uid: true,
        flags: true,
        envelope: true,
        internalDate: true,
        headers: ["list-unsubscribe", "precedence", "x-yahoofilteredbulk"]
      })) {
        messages.push(messageSummary(message));
      }
    }

    return sendJson(response, 200, { messages: messages.reverse() });
  } catch (error) {
    console.error("Yahoo inbox request failed:", error);
    return sendJson(response, 502, { error: "Could not load the Yahoo inbox. Check the mailbox settings and try again." });
  } finally {
    mailboxLock?.release();
    client.close();
  }
}
