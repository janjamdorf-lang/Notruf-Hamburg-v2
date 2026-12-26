const { getSession, clearSession } = require("../lib/session");

// GET: aktuell angemeldeter Nutzer (oder null). DELETE: abmelden.
module.exports = async (req, res) => {
  if (req.method === "DELETE") {
    clearSession(res);
    return res.json({ ok: true });
  }
  const user = getSession(req);
  res.json({ user });
};
