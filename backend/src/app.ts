import express from "express";
import healthRoutes from "./routes/health.routes";

const app = express();

// Global middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/v1/health", healthRoutes);

export default app;