// Vercel runs files in /api as serverless functions.
// This wraps the Express app and strips the "/api" prefix so routes
// in server.js can be written as "/hello", "/time", etc.
import app from "../server/server.js";

export default function handler(req, res) {
    req.url = req.url.replace(/^\/api/, "") || "/";
    return app(req, res);
}
