const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  comments: [{ comment: { type: String, required: true } }]
});

postSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Post", postSchema);