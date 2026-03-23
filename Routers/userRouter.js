const Router = require("express");
const { createUser, getAllUser, getUser, deleteUser, updateUser } = require("../Controllers/userController");
// const { createPost, getAllPost, getPost, deletePost, updatePost } = require("../Controllers/blogController");

const userRouter = Router();

// create a post
userRouter.post("/user", createUser);

// get all post
userRouter.get("/alluser", getAllUser);

// get a post
userRouter.get("/user/:id", getUser);

// delete a post
userRouter.delete("/user/:id", deleteUser)

// update a post
userRouter.put("/user/:id", updateUser)

module.exports = userRouter;