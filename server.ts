import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { createServer } from "http";
import { createServer as createViteServer } from "vite";
import fetch from "node-fetch";

async function startServer() {

  const app = express();
  const server = createServer(app);

  

  app.get("/api/bua", async (_req, res) => {
    try {
      const upstream = await fetch("https://api.misfitzstatz.com/get-bua", { headers: { "Accept": "application/json" } });
      const body = await upstream.text();
      res.status(upstream.status).type(upstream.headers.get("content-type") || "application/json").send(body);
    } catch (error) {
      console.error("BUA API Fehler:", error);
      res.status(502).json({ error: "Die BUA-Datenquelle ist momentan nicht erreichbar." });
    }
  });
  app.get("/api/tournament-info", (req, res) => {

    res.json({ name: "Brawl Unity Arena 2", status: "In Progress" });

  });

  if (process.env.NODE_ENV !== "production") {

    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });

    app.use(vite.middlewares);

  } else {

    app.use(express.static("dist"));

  }

  const PORT = Number(process.env.PORT || 3000);

  server.listen(PORT, "0.0.0.0", () => {
    console.log("Server läuft auf http://localhost:" + PORT);
  });

}

startServer();