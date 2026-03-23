const express = require("express");
const { postComment, getAllComment, updateComment, deleteComment, getComment } = require("../Controllers/commentController");
const middleWare = require("../middleware.js/authMiddleware");
const commentPath = express.Router();

// create comment
commentPath.post("/comment/:postid",middleWare, postComment);

// get all comments
commentPath.get("/allcomment", getAllComment);

// get a particular comment
commentPath.get("/comment/:postid", getComment)

// update your comment
commentPath.put("/comment/:postid",middleWare, updateComment);

// delete your comment
commentPath.delete("/comment/:postid",middleWare, deleteComment);

module.exports = commentPath;