import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { WebSocketServer, WebSocket } from "ws";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);
  const PORT = 3000;

  // WebSocket Relay for Gemini Multimodal Live API
  const wss = new WebSocketServer({ server, path: "/api/voice-relay" });

  wss.on("connection", (clientWs) => {
    console.log("Client connected to voice relay");

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY is not set");
      clientWs.close(1011, "Server configuration error");
      return;
    }

    // Gemini Multimodal Live API WebSocket URL (v1alpha)
    const geminiUrl = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContent?key=${apiKey}`;
    
    const geminiWs = new WebSocket(geminiUrl);

    // Keep-alive heartbeat
    const heartbeatInterval = setInterval(() => {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.ping();
      }
      if (geminiWs.readyState === WebSocket.OPEN) {
        // Gemini API might not support ping/pong directly on this endpoint, 
        // but keeping the socket active through relay activity usually works.
      }
    }, 30000);

    geminiWs.on("open", () => {
      console.log("Connected to Gemini API");
    });

    geminiWs.on("message", (data) => {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(data);
      }
    });

    geminiWs.on("close", (code, reason) => {
      console.log("Gemini API connection closed", code, reason.toString());
      clientWs.close(code, reason);
    });

    geminiWs.on("error", (error) => {
      console.error("Gemini API error", error);
      clientWs.close(1011, "Gemini API error");
    });

    clientWs.on("message", (data, isBinary) => {
      if (geminiWs.readyState === WebSocket.OPEN) {
        if (isBinary) {
          geminiWs.send(data);
        } else {
          geminiWs.send(data.toString());
        }
      }
    });

    clientWs.on("close", (code, reason) => {
      console.log(`Client disconnected: ${code} ${reason}`);
      clearInterval(heartbeatInterval);
      if (geminiWs.readyState === WebSocket.OPEN) {
        geminiWs.close();
      }
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
