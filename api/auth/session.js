import { authorizeInboxRequest } from "../../lib/firebase-auth.js";

function sendJson(response, status, body) {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  return response.status(status).json(body);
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
    console.error("Firebase inbox session verification failed:", error instanceof Error ? error.name : "Unknown error");
    return sendJson(response, 503, { error: "Could not verify account access. Try again later." });
  }

  if (access.status === 401) return sendJson(response, 401, { authenticated: false });
  if (access.status === 403) {
    return sendJson(response, 403, {
      authenticated: false,
      reason: access.reason
    });
  }
  if (access.status === 503) {
    return sendJson(response, 503, { error: "Firebase inbox authentication is not configured." });
  }

  return sendJson(response, 200, {
    authenticated: true,
    email: access.email
  });
}
