const express = require("express");
const mongoose = require("mongoose");
const Post = require("../models/Post");

const router = express.Router();

// Check the post ID before running any route that uses :id.
router.param("id", (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ message: "Invalid post ID" });
  }
  next();
});

// GET /posts
router.get("/", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

// POST /posts
router.post("/", async (req, res) => {
  const { title, content } = req.body || {};

  if (typeof title !== "string" || typeof content !== "string") {
    return res.status(400).json({ message: "Send a title and content" });
  }

  const post = await Post.create({
    title: title.trim(),
    content: content.trim()
  });

  res.status(201).json(post);
});

// GET /posts/:id
router.get("/:id", async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post);
});

// PUT /posts/:id
router.put("/:id", async (req, res) => {
  const { title, content } = req.body || {};

  if (typeof title !== "string" || typeof content !== "string") {
    return res.status(400).json({ message: "Send a title and content" });
  }

  const post = await Post.findByIdAndUpdate(
    req.params.id,
    { title: title.trim(), content: content.trim() },
    { new: true, runValidators: true }
  );

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post);
});

// DELETE /posts/:id
router.delete("/:id", async (req, res) => {
  const post = await Post.findByIdAndDelete(req.params.id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.status(204).end();
});

// GET /posts/:id/comments
router.get("/:id/comments", async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post.comments);
});

// POST /posts/:id/comments
router.post("/:id/comments", async (req, res) => {
  const comment = req.body?.comment;

  if (typeof comment !== "string" || !comment.trim()) {
    return res.status(400).json({ message: "Write a comment first" });
  }

  const newComment = { comment: comment.trim() };

  const result = await Post.updateOne(
    { _id: req.params.id },
    { $push: { comments: newComment } },
    { runValidators: true }
  );

  if (result.matchedCount === 0) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.status(201).json(newComment);
});

module.exports = router;