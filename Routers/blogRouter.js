const Router = require("express");
const { createPost, getAllPost, getPost, deletePost, updatePost } = require("../Controllers/blogController");
const middleWare = require("../middleware.js/authMiddleware");

const blogRouter = Router();

// create a post
blogRouter.post("/post", middleWare, createPost);

// get all post
blogRouter.get("/allpost", getAllPost);

// get a post
blogRouter.get("/post/:id", getPost);

// delete a post
blogRouter.delete("/post/:id", middleWare, deletePost)

// update a post
blogRouter.put("/post/:id", middleWare, updatePost)

module.exports = blogRouter;