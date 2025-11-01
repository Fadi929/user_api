const express = require("express");
const { resolve } = require("path");
const connectDB = require("./db");
const userRoutes = require("./routes/userRoutes");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 3010;

// Middleware
app.use(express.json());
app.use(express.static("static"));

// Connect DB
connectDB();

// Routes
app.use("/api", userRoutes);

app.get("/", (req, res) => {
  res.sendFile(resolve(__dirname, "pages/index.html"));
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
