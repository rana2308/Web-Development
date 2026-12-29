const mongoose = require("mongoose");
const app = require("./app");

async function startServer() {
  try {
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
    const port = process.env.PORT || 5000;

    await mongoose.connect(mongoUri, { dbName: "Twitter" });
    console.log("Connected to MongoDB");

    app.listen(port, "0.0.0.0", () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

startServer();