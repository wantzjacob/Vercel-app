import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(express.json());

// GET /api/hello  -> simple JSON response
app.get("/hello", function(req, res) {
    res.json({ message: "Hello from Express on Vercel!" });
});

// GET /api/time  -> current server time
app.get("/time", function(req, res) {
    res.json({ time: new Date().toISOString() });
});

// POST /api/echo  -> sends back whatever JSON you post
app.post("/echo", function(req, res) {
    res.json({ youSent: req.body });
});

app.use(function(req, res) {
    res.status(404).json({ error: "Not found: " + req.originalUrl });
});

// Local development only: serve the client folder and the API from one port,
// mirroring how Vercel serves them (pages at /, API at /api).
if (!process.env.VERCEL) {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const local = express();
    local.use("/client", express.static(path.join(__dirname, "../client")));
    local.get("/", (req, res) => res.sendFile(path.join(__dirname, "../client/index.html")));
    local.use("/api", app);
    local.listen(3000, () => console.log("Running at http://localhost:3000"));
}

export default app;
