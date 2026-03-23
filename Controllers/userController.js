
const { sendMails, generateOtp } = require("../libraries/sendMail");
const post = require("../Schema/blogSchema");
const user = require("../Schema/userSchema");
const bcrypt = require("bcrypt")

// to create a post
const createUser = async (req, res)=>{
    try {
        const {name, gmail, number, password} = req.body;
        if (!name||!gmail||!number||!password) {
            res.status(200).json({mess: `all field required`});
        } else {
            const existUser = await user.findOne({gmail});
            if (existUser) {
                res.status(404).json({mess: `already registered, proceed to login in`});
            }
            const hashPassword = await bcrypt.hash(password, 10)

            const {otp, otpInvalid} = generateOtp()
            const time = Date.now()
            const User = new user(
                {name, 
                gmail, 
                number, 
                password: hashPassword,
                otp,
                otpInvalid,
                lastOtpSent: time
                }
            );
            await User.save();

            try {
                const mailObj = {
                    mailFrom: `blog app ${process.env.EMAIL}`,
                    mailTo: gmail,
                    subject: "otp for verification",
                    body: `
                    <h1>welcome to blog app</h1>
                    <p>this is the otp ${otp} that will be needed for verification before we sign you up</p>
                    <p>do not share with anyone</p>
                    `
                }

                const info = await sendMails(mailObj);
                console.log(info);
            } catch (error) {
                console.log(error);
            }
            
            res.status(200).json(User);        
        }
    } catch (error) {
        res.status(500).json({mess: error.message})
    }
}

// get all post
const getAllUser = async (req, res)=> {
    try {
        const User = await user.find();
        if(!User) return res.status(400).json({mess: "create a user first"})
        res.status(200).json(User)
    } catch (error) {
        res.status(500).json({mess: error.message})
    }
}

// get a post
const getUser = async (req, res)=>{
    try {
        const {id} = req.params;
        const User = await user.findById(id);
        if(!User) return res.status(400).json({mess: `the user with the id ${id} is not found`});

        res.status(200).json(User);
    } catch (error) {
        res.status(500).json({mess: error.message})
    }
}

// delete a post
const deleteUser = async (req, res)=>{
    try {
        const {id} = req.params;
        const User = await user.findByIdAndDelete(id);
        if(!User) return res.status(400).json({mess: `the user with this id ${id} can't be deleted cause it is not found`})
        res.status(200).json(User);
    } catch (error) {
        res.status(500).json({mess: error.message})
    }
}

// update the post
const updateUser = async (req, res)=>{
    try {
        const {name, gmail, number} = req.body;
        const {id} = req.params;

        const User = await user.findByIdAndUpdate(
            id,
            {name, gmail, number}
        )
        if(!User) return res.status(400).json({mess: `the user with this id ${id} is not found, so they can't be any update`});

        res.status(200).json(User);
    } catch (error) {
        res.status(500).json({mess: error.message})
    }
}
module.exports = {
    createUser,
    getAllUser,
    getUser,
    deleteUser,
    updateUser
}