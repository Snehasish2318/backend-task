const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
require("dotenv").config();
const connectDB = require("./config/db");

connectDB();
app.get("/test", (req, res) => {
  res.json({ message: "API working fine ✅" });
});
