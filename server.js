const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
const posts = [];
app.get("/posts", (req, res) => {
  res.json(posts);
});
let nextId = 1;

app.post("/posts", (req, res) => {
  const post = {
  id: nextId,
  title: req.body.title,
  content: req.body.content,
  comments: []
};

  nextId++;
  posts.push(post);
  res.status(201).json(post);
});
app.get("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find(item => item.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post);
});

app.get("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find(item => item.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post.comments);
});

app.post("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find(item => item.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const comment = req.body?.comment;
  if (typeof comment !== "string" || comment.trim() === "") {
    return res.status(400).json({ message: "Write a comment first" });
  }

  post.comments.push({ comment });
  res.status(201).json({ comment });
});
app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find(item => item.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const { title, content } = req.body || {};

  if (typeof title !== "string" || typeof content !== "string") {
    return res.status(400).json({ message: "Send a title and content" });
  }

  post.title = title;
  post.content = content;
  res.json(post);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

