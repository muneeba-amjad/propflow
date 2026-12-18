import express from "express";
import cors from "cors";
import { healthRouter } from "./routes/health";

export const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(express.json());

app.use("/api/health", healthRouter);