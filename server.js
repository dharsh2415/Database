const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/postsDB")
.then(()=> console.log("MongoDB Connected"))
.catch((err)=> console.log(err));

/* ---------------- SCHEMA ---------------- */

const schema = new mongoose.Schema({
  title: String,
  content: String
});

/* ---------------- MODEL ---------------- */

const Post = mongoose.model("Post", schema);

/* ---------------- ROUTES ---------------- */

/* 1️⃣ GET all posts */

app.get("/getPosts", async (req,res)=>{
  const posts = await Post.find();
  res.json(posts);
});

/* 2️⃣ ADD post */

app.post("/addPosts", async (req,res)=>{

  const newPost = new Post({
    title: req.body.title,
    content: req.body.content
  });

  const savedPost = await newPost.save();

  res.json(savedPost);
});

/* 3️⃣ DELETE post */

app.delete("/delPosts/:id", async (req,res)=>{

  const deletedPost = await Post.findByIdAndDelete(req.params.id);

  res.json({
    message:"Post deleted",
    deletedPost
  });

});

/* 4️⃣ UPDATE post */

app.patch("/post/:id", async (req,res)=>{

  const updatedPost = await Post.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new:true }
  );

  res.json(updatedPost);
});

/* ---------------- SERVER ---------------- */

app.listen(3000, ()=>{
  console.log("Server running on port 3000");
});