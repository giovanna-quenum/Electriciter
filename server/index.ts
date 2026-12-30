import express, { type ErrorRequestHandler } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { initializeDatabase, pool } from "./db.js";

const quoteRequestSchema = z.strictObject({
  fullName: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(6).max(30),
  area: z.enum(["Cotonou", "Abomey-Calavi", "Godomey", "Autre"]),
  service: z.enum([
    "Installation électrique",
    "Dépannage électrique",
    "Caméras de surveillance",
    "Maintenance électrique",
    "Tableau électrique",
    "Mise aux normes",
  ]),
  details: z.string().trim().min(10).max(5000),
});

const app = express();
const port = Number(process.env.PORT ?? 3001);
const frontendOrigin = process.env.FRONTEND_ORIGIN;

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(express.json({ limit: "10kb" }));
app.use((request, response, next) => {
  const origin = request.get("origin");
  if (!origin || !frontendOrigin) {
    next();
    return;
  }

  if (origin !== frontendOrigin) {
    response.status(403).json({ error: "Origine non autorisée." });
    return;
  }

  response.setHeader("Access-Control-Allow-Origin", frontendOrigin);
  response.setHeader("Vary", "Origin");
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (request.method === "OPTIONS") {
    response.sendStatus(204);
    return;
  }

  next();
});

app.get("/api/health", async (_request, response, next) => {
  try {
    await pool.query("SELECT 1");
    response.json({ status: "ok" });
  } catch (error) {
    next(error);
  }
});

app.post(
  "/api/quotes",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Trop de demandes. Réessayez dans quelques minutes." },
  }),
  async (request, response, next) => {
    const parsedRequest = quoteRequestSchema.safeParse(request.body);

    if (!parsedRequest.success) {
      response.status(400).json({
        error: "Vérifiez les champs du formulaire et réessayez.",
      });
      return;
    }

    try {
      const { fullName, phone, area, service, details } = parsedRequest.data;
      const result = await pool.query(
        `INSERT INTO quote_requests (full_name, phone, area, service, details)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, created_at`,
        [fullName, phone, area, service, details],
      );

      response.status(201).json({
        id: result.rows[0].id,
        createdAt: result.rows[0].created_at,
      });
    } catch (error) {
      next(error);
    }
  },
);

app.use((_request, response) => {
  response.status(404).json({ error: "Ressource introuvable." });
});

const handleError: ErrorRequestHandler = (error, _request, response, next) => {
  if (
    typeof error === "object" &&
    error !== null &&
    "type" in error &&
    error.type === "entity.parse.failed"
  ) {
    response.status(400).json({ error: "Le JSON envoyé est invalide." });
    return;
  }

  if (response.headersSent) {
    next(error);
    return;
  }

  console.error("API request failed:", error);
  response.status(500).json({
    error: "Le service est momentanément indisponible. Réessayez plus tard.",
  });
};

app.use(handleError);

async function startServer() {
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a valid TCP port.");
  }

  await initializeDatabase();

  const server = app.listen(port, "0.0.0.0", () => {
    console.info(`API listening on port ${port}`);
  });

  const shutdown = () => {
    server.close((error) => {
      if (error) {
        console.error("API shutdown failed:", error);
        process.exitCode = 1;
      }

      void pool.end().catch((poolError: unknown) => {
        console.error("Database shutdown failed:", poolError);
        process.exitCode = 1;
      });
    });
  };

  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
}

startServer().catch(async (error: unknown) => {
  console.error("API startup failed:", error);
  await pool.end();
  process.exitCode = 1;
});
