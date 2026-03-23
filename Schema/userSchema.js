const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
       type: String,
       required: true
    },

    gmail: {
       type: String,
       required: true
    },

    number: {
        type: Number,
        required: true
    },

    password: {
        type: String,
        required: true
    },
    
    profile: {
        state: String,
        country: String,
        bio: String
    },
    otp: {type: String},
    otpInvalid: {type: Date},
    lastOtpSent: {type: Date},
    verification: {
        type: Boolean,
        default: true
    }
}, {timestamps: true});

const user = mongoose.model("user", userSchema);

module.exports = user;