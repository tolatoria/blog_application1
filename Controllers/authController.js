const bcrypt = require("bcrypt");
const user = require("../Schema/userSchema");
const jwt = require("jsonwebtoken");

const signIn = async (req, res) => {
    const {gmail, password} = req.body;
    if(!gmail || !password){
        res.status(400).json({mess: `provide your email and password in the required field`})
    }
    try {
        const existUser = await user.findOne({gmail});
        if (!existUser) {
            res.status(400).json({mess: `email not found, proceed to regstering`})
        }

        const comparePassword = await bcrypt.compare(password, existUser.password);
        if (!comparePassword) {
            res.status(400).json({mess: `invalid email or password`})
        }

        const getToken = (id) =>{
            return jwt.sign({id}, process.env.JWT, {expiresIn: "30min"})
        };

        const token = getToken(existUser._id);
        return res
                .cookie("token", token, {
                    httpOnly: true,
                    sameSite: "strict"
                })
                .status(200)
                .json({mess: "logged in successful"})

    } catch (error) {
        res.status(500).json({mess: error.message});
    }
}

module.exports = signIn;