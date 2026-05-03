const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// ─── Swagger ─────────────────────────────────────────────
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

// ─── Middleware ─────────────────────────────────────────
app.use(express.json());

// Swagger UI route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ─── Routes ─────────────────────────────────────────────
const memberRoutes = require("./routes/memberRoute.js");
const userRoutes = require("./routes/userRoute.js");
const emailLogRoutes = require("./routes/emailLogRoute.js");
const committeeRoutes = require("./routes/committeeRoute.js");

app.use("/api", memberRoutes);
app.use("/api", userRoutes);
app.use("/api", emailLogRoutes);
app.use("/api", committeeRoutes);

// ─── 404 Handler ────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ─── Global Error Handler ───────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

// ─── Start Server ───────────────────────────────────────
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Swagger Docs: http://localhost:${PORT}/api-docs`);
});

// setInterval(() => {
//   console.log("server alive");
// }, 5000);

module.exports = app;
