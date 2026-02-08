const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

const authRoutes = require("./routes/authRoutes");
const agentRoutes = require("./routes/agentRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

dotenv.config();

const app = express();

/* 1️⃣ middleware FIRST */
app.use(express.json());

/* 2️⃣ routes AFTER middleware */
app.use("/api/auth", authRoutes);
app.use("/api/agents", agentRoutes);
app.use("/api", uploadRoutes);

/* 3️⃣ database */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Mongo error:", err));

/* 4️⃣ test route */
app.get("/", (req, res) => {
  res.send("Backend with MongoDB is running");
});

/* 5️⃣ server */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
