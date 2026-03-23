const mongoose = require("mongoose");
// const user = require("./userSchemer");

const commentSchema = new mongoose.Schema({
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },

    postid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "post",
        required: true
    },

    text: {
        type: String,
    }
}, {timestamps: true});

const comment = mongoose.model("comment", commentSchema);

module.exports = comment;