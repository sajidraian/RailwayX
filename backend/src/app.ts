
import express from "express";

const app = express();

// Global middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

export default app;
