const { onRequest } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

initializeApp();

// Answers only a request that carries a valid Firebase sign-in.
exports.whoami = onRequest({ region: "us-central1", maxInstances: 1 }, async (req, res) => {
  const match = /^Bearer (.+)$/.exec(req.get("Authorization") || "");
  if (!match) {
    res.status(401).json({ error: "sign-in required" });
    return;
  }
  try {
    const token = await getAuth().verifyIdToken(match[1]);
    res.json({ uid: token.uid });
  } catch {
    res.status(401).json({ error: "sign-in required" });
  }
});
