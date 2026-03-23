const jwt = require("jsonwebtoken");
const user = require("../Schema/userSchema");

const middleWare = async (req, res, next) =>{
    const token = req.cookies.token;
    const jwtSecret = process.env.Jwt;

    if (!token) {
        res.status(400).json({mess: "sign in to generate token"})
    }

    try {
        const verifiedToken = jwt.verify(token, jwtSecret);
        if (!verifiedToken) {
            res.status(400).json({mess: `invalid secret`})
        }

        const User = await user.findById({_id: verifiedToken.id}).select("-password")

        if (!User) {
            res.status(400).json({mess: `invalid token`})
        }

        req.user = User;
        next()
    } catch (error) {
        res.status(500).json({mess: error.message})
    }
}

module.exports = middleWare;
