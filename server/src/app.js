import express from "express";
import "./config/env.config.js";
import indexRoutes from "./routes/index.js";
import cors from "cors";
import generatedErrors from "./middleware/error.js";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/api", indexRoutes);
app.use(generatedErrors);
export default app;
