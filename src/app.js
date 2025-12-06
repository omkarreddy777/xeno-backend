import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { syncModels } from "./models/index.js";
import authRoutes from "./routes/auth.routes.js";
import tenantRoutes from "./routes/tenant.routes.js";
import metricsRoutes from "./routes/metrics.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Backend running" });
});

app.use("/auth", authRoutes);
app.use("/api/tenant", tenantRoutes);
app.use("/api/metrics", metricsRoutes);

syncModels().catch((err) => {
  console.error("Model sync error:", err.message);
});

export default app;
