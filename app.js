const express = require("express");
const cors = require("cors");
const postsRouter = require("./routes/postRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/posts", postsRouter);

app.use((error, req, res, next) => {
  if (error.name === "ValidationError" || error.type === "entity.parse.failed") {
    return res.status(400).json({ message: error.message });
  }

  console.error(error.message);
  res.status(500).json({ message: "Server error" });
});

module.exports = app;