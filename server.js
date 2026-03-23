const express = require("express");
const connectDb = require("./Connection/blogConnection");
const blogRouter = require("./Routers/blogRouter");
const userRouter = require("./Routers/userRouter");
const cookieparser = require("cookie-parser");
const authRouter = require("./Routers/authRouter");
const commentPath = require("./Routers/commentRouter");
const otpRouter = require("./Routers/otpRouter");



require("dotenv").config();
connectDb();

const port = process.env.Port || 3000;
const server = express()


server.use(express.json());
server.use(express.urlencoded({extended: true}))
server.use(cookieparser());

server.use("/api", userRouter);
server.use("/api", blogRouter);
server.use("/api", authRouter);
server.use("/api", commentPath);
server.use("/api", otpRouter);


server.listen(port, () => {
    console.log(`the server with the port number ${port} is actively listening`);
});