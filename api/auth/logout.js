import { verifyFirebaseRequest } from "../../lib/firebase-auth.js";

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    response.setHeader("Cache-Control", "no-store");
    return response.status(405).json({ error: "Method not allowed." });
  }

  let verification;
  try {
    verification = await verifyFirebaseRequest(request);
  } catch (error) {
    console.error("Firebase sign-out failed:", error instanceof Error ? error.name : "Unknown error");
    response.setHeader("Cache-Control", "no-store");
    return response.status(503).json({ error: "Could not sign out. Try again later." });
  }

  if (verification.status !== 200) {
    response.setHeader("Cache-Control", "no-store");
    return response.status(verification.status).json({ error: "A valid sign-in is required." });
  }

  try {
    await verification.auth.revokeRefreshTokens(verification.user.uid);
  } catch (error) {
    console.error("Firebase token revocation failed:", error instanceof Error ? error.name : "Unknown error");
    response.setHeader("Cache-Control", "no-store");
    return response.status(503).json({ error: "Could not revoke the sign-in. Try again later." });
  }

  response.setHeader("Cache-Control", "no-store");
  return response.status(204).end();
}
