// OpenDive control server: let trusted local agents drive the app over HTTP
// on localhost. A random token lives in the app data folder; every request
// must send it as the X-OpenDive-Token header.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
function start({ act, clocks, settings, port = 8765 }) {
  const tokenPath = path.join(
    require("electron").app.getPath("userData"),
    "control-token",
  );
  let token;
  try {
    token = fs.readFileSync(tokenPath, "utf8").trim();
  } catch {}
  if (!token) {
    token = crypto.randomBytes(24).toString("hex");
    fs.writeFileSync(tokenPath, token, { mode: 0o600 });
  }
  const server = http.createServer((req, res) => {
    const json = (code, body) => {
      res.writeHead(code, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    };
    if (req.headers["x-opendive-token"] !== token)
      return json(401, { error: "bad token" });
    if (req.method === "GET" && req.url === "/health")
      return json(200, { ok: true, app: "OpenDive" });
    if (req.method === "GET" && req.url === "/stats")
      return json(200, { actions: clocks.stats() });
    if (req.method === "GET" && req.url === "/settings")
      return json(200, settings());
    if (req.method === "POST" && req.url === "/act") {
      let body = "";
      req.on("data", (c) => (body += c));
      req.on("end", async () => {
        try {
          const { steps } = JSON.parse(body || "{}");
          const out = await act(steps || [], true);
          json(200, { ok: true, result: out });
        } catch (e) {
          json(400, { ok: false, error: String((e && e.message) || e) });
        }
      });
      return;
    }
    json(404, { error: "not found" });
  });
  server.on("error", (e) =>
    console.warn("[OpenDive] control server unavailable:", e.message),
  );
  server.listen(port, "127.0.0.1");
  console.log("[OpenDive] control server on 127.0.0.1:" + port + ", token file:", tokenPath);
  return { port, token };
}
module.exports = { start };
