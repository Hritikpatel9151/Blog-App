

import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/user.route";
import { generalLimiter } from "./middleware/rateLimit.middleware";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";
import { renderToString } from "react-dom/server";
import { StaticRouter } from 'react-router-dom/server';
import React, { JSX } from "react";
import { fileURLToPath } from "url";
import fs from "fs";
import path from "path";
import App from "./client/App";



const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.resolve(__dirname, "../public")));

// Middleware
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static("uploads"));

// Rate Limiting
app.use(generalLimiter)

// Routes
app.use("/api/auth", authRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// Health check
app.get("/", (_req, res) => {
  res.send("AuthHub Backend is running 🚀");
});

app.get("/:path", (req, res) => {
  const html = renderToString(
    React.createElement(
      StaticRouter,
      { location: req.url },
      React.createElement(App, null)
    )
  );

  const template = fs.readFileSync(
    path.resolve(__dirname, "./views/index.html"),
    "utf8"
  );
  const finalHtml = template.replace("<!--APP-->", html);

  res.send(finalHtml);
});


export default app;
