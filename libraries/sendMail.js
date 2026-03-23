const nodemailer = require("nodemailer");
const crypto = require("crypto");


const generateOtp = ()=>{
    return{
        otp: Math.floor(100000 + Math.random() * 900000).toString(),
        otpInvalid: new Date(Date.now() + 20 * 60 * 1000)
    }
}

const sendMails = async ({mailFrom, mailTo, subject, body})=>{
    const Transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        secure: true,
        auth: {
            user: process.env.EMAIL,
            pass: process.env.BLOG_PASS,
        }
    })

    const info = await Transporter.sendMail({
        from: mailFrom,
        to: mailTo,
        subject,
        html: body
    })
    return info;
}

module.exports = {generateOtp, sendMails}