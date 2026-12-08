import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const SAVED_PROMPTS_PATH = path.resolve(process.cwd(), "prompts", "saved-prompts.json");

function savedPromptsApiPlugin() {
  return {
    name: "saved-prompts-json-api",
    configureServer(server) {
      server.middlewares.use("/api/saved-prompts", (req, res, next) => {
        if (req.method === "GET") {
          try {
            if (!fs.existsSync(SAVED_PROMPTS_PATH)) {
              fs.mkdirSync(path.dirname(SAVED_PROMPTS_PATH), { recursive: true });
              fs.writeFileSync(SAVED_PROMPTS_PATH, "[]\n", "utf8");
            }
            const raw = fs.readFileSync(SAVED_PROMPTS_PATH, "utf8");
            res.setHeader("Content-Type", "application/json");
            res.end(raw || "[]");
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: err.message }));
          }
          return;
        }

        if (req.method === "POST") {
          let body = "";
          req.on("data", (chunk) => {
            body += chunk;
          });
          req.on("end", () => {
            try {
              const parsed = JSON.parse(body || "[]");
              fs.mkdirSync(path.dirname(SAVED_PROMPTS_PATH), { recursive: true });
              fs.writeFileSync(
                SAVED_PROMPTS_PATH,
                `${JSON.stringify(parsed, null, 2)}\n`,
                "utf8"
              );
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ ok: true, count: parsed.length }));
            } catch (err) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: err.message }));
            }
          });
          return;
        }

        next();
      });
    }
  };
}

const comfyProxy = {
  target: "http://localhost:8188",
  changeOrigin: true,
  ws: true,
  rewrite: (pathStr) => pathStr.replace(/^\/comfyui/, ""),
  configure: (proxy) => {
    proxy.on("proxyReq", (proxyReq) => {
      proxyReq.setHeader("origin", "http://localhost:8188");
    });
  }
};

export default defineConfig({
  base: "./",
  plugins: [react(), savedPromptsApiPlugin()],
  build: {
    sourcemap: false
  },
  server: {
    proxy: {
      "/comfyui": comfyProxy
    }
  },
  preview: {
    proxy: {
      "/comfyui": comfyProxy
    }
  }
});
