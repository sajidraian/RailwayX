
import express from "express";
import healthRoutes from "./routes/health.routes";
import trainRoutes from "./routes/train.routes";
import paymentRoutes from "./routes/payment.routes";

const app = express();

// Global middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/trains", trainRoutes);
app.use("/api/v1/payments", paymentRoutes);

export default app;
