const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const postsRouter = require("./routes/postRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/posts", postsRouter);

app.use((error, req, res, next) => {
  if (error.name === "ValidationError") {
    return res.status(400).json({ message: error.message });
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON" });
  }

  console.error(error.message);
  res.status(500).json({ message: "Server error" });
});

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { dbName: "Twitter" });
    console.log("Connected to MongoDB");

    app.listen(3000, () => {
      console.log("Server running on http://localhost:3000");
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }
}

startServer();