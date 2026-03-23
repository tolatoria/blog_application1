const crypto = require("crypto");
const { generateOtp, sendMails } = require("../libraries/sendMail");
const user = require("../Schema/userSchema");

const otpController = async (req, res) =>{
    const {otp, gmail} = req.body;
    if (!otp || !gmail) {
        return res.status(400).json({ error: "OTP and email are required" });
    }

    try {
        const existingUser = await user.findOne({gmail});
        if (!existingUser) {
            return res.status(400).json({message: "user not found, proceed to registering"})
        }
        if (existingUser.verification) {
            return res.status(400).json({message: "user already verified"})
        }
        if (existingUser.otp && existingUser.otp !== otp) {
            return res.status(400).json({message: "invalid token"})
        }
        if (existingUser.otpInvalid < Date.now()) {
            return res.status(400).json({message: "token has expired, proceed to generating another one"})
        }

        existingUser.otp = undefined;
        existingUser.otpInvalid = undefined;
        existingUser.verification = true;

        await existingUser.save();

        res.status(200).json({message: "verification successful"});
   } 
    catch (error) {
        console.log(error);
        
        return res.status(500).json({ error: "Internal server error" });
    }
}

const otpResend = async (req, res) =>{
    const {gmail} = req.body;
    const time = Date.now();
    
    if (!gmail) {
        return res.status(400).json({ error: "Email is required" });
    }

    try {
        const existingUser = await user.findOne({gmail});
        if (!existingUser) {
            return res.status(400).json({message: "user not found, proceed to registering"})
        }
        if (existingUser.verification) {
            return res.status(400).json({message: "user already verified"})
        }
        if (time - existingUser.lateOtpSent < 60 * 1000) {
            return res.status(400).json({message: "you can only request for otp after 1 minute of the last request"})
        }
        
        const {otp, otpInvalid} = generateOtp();
    
        existingUser.otp = otp;
        existingUser.otpInvalid = otpInvalid;
        existingUser.lateOtpSent = time;

        await existingUser.save();
        try {
            const mailObj = {
                mailFrom: `tasker ${process.env.Email}`,
                mailTo: existingUser.gmail,
                subject: `required otp`,
                body: `
                <h1>welcome to tasker, were managing task is our priority</h1>
                <p>this is the required otp ${otp} needed to complete your signup</p>
                <p>don't share with anyone</p>
                `
            }

            const info = await sendMails(mailObj);
            console.log(info);
        } catch (error) {
            res.status(500).json(error.message)
        }
        res.status(200).json({message: "otp sent successfully"});
   } 
    catch (error) {
        return res.status(500).json({ error: "Internal server error" });
    }
}

module.exports = {
    otpController, 
    otpResend
}