const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },

    name: {
       type: String,
       required: true
    },

    skill: {
       type: String,
       required: true
    },

    topic: {
        type: String,
        required: true
    },

    postBody:{
        type: String,
        required: true
    },

    Date: {
        type: Date,
        default: Date.now
    }
}, {timestamps: true});

const post = mongoose.model("post", postSchema);

module.exports = post;