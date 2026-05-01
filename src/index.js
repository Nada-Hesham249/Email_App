const express = require("express");
const app = express();

// ─── Middleware ───────────────────────────────────────────────────
app.use(express.json()); 

// ─── Routes ──────────────────────────────────────────────────────
const memberRoutes = require("./routes/memberRoute.js");
const userRoutes = require("./routes/userRoute.js");
app.use("/api", memberRoutes);
app.use("/api", userRoutes);

// ─── 404 Handler ─────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});
 
// ─── Global Error Handler ─────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

// ─── Start Server ─────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;


