import type { Plugin } from "vite";
import fs from "fs";
import path from "path";

/** API de desenvolvimento: PUT /api/cardapio grava public/cardapio.json */
export function menuJsonApiPlugin(): Plugin {
  const jsonPath = path.resolve(process.cwd(), "public/cardapio.json");

  return {
    name: "menu-json-api",
    configureServer(server) {
      server.middlewares.use("/api/cardapio", (req, res, next) => {
        if (req.method !== "PUT") {
          next();
          return;
        }

        const chunks: Buffer[] = [];
        req.on("data", (chunk: Buffer) => chunks.push(chunk));
        req.on("end", () => {
          try {
            const body = Buffer.concat(chunks).toString("utf8");
            const parsed = JSON.parse(body);
            fs.mkdirSync(path.dirname(jsonPath), { recursive: true });
            fs.writeFileSync(jsonPath, JSON.stringify(parsed, null, 2) + "\n", "utf8");
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: true }));
          } catch {
            res.statusCode = 400;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: false, error: "JSON inválido" }));
          }
        });
        req.on("error", () => {
          res.statusCode = 500;
          res.end();
        });
      });
    },
  };
}
