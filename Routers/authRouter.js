const Router = require("express");
const signIn = require("../Controllers/authController");
const authRouter = Router();


authRouter.post("/signin", signIn)

module.exports = authRouter;