const comment = require("../Schema/commentSchema");


const postComment = async (req, res) => {
    
    const User = req.user;
    const postid = req.params.postid;
    const {text} = req.body;

    if (!text) {
        res.status(400).json({mess: `text required`})
    }
    
    if(!postid){
        res.status(401).json({mess: `there is no post to comment on`})
    };

    try {
        const Comment = new comment({text, postid, userid: User._id});
        await Comment.save();
        res.status(200).json({mess: `comment posted successfully`})
    } catch (error) {
        console.log(error)
        res.status(500).json({mess: error.message});
    }
}

const getAllComment = async (req, res) =>{
    try {
        const Comment = await comment.find().populate().select("-password");

        if (!Comment) {
            res.status(400).json({mess: `comment not made yet`});
        }
        res.status(200).json({mess: Comment})
    } catch (error) {
        console.log(error);
        res.status(500).json({mess: error.message});
    }
};

const getComment = async (req, res) =>{
    const id = req.params.id;
    try {
        const Comment = await comment.findById(id);

        if (!Comment) {
            res.status(400).json({mess: `comment of this id ${id} can't be found`});
        }
        res.status(200).json({mess: Comment});

    } catch (error){
        console.log(error)
        res.status(500).json({mess: error.message});
    }
};

const updateComment = async (req, res) =>{
    const id = req.params.id;
    const {text} = req.body;
    const User = req.user;
    const Comment = await comment.findById(id, {text}, {new: true});

    if (!Comment) {
        res.status(400).json({mess: `comment of this id ${id} can't be found`});
    }

    try {
        if (comment.userid !== User._id) {
            res.status(400).json({mess: `you can't update comment that is not yours`});
        }

        await Comment.updateOne();
        res.status(200).json({mess: Comment});

    } catch (error) {
        console.log(error)
        res.status(500).json({mess: error.message});
    }
};

const deleteComment = async (req, res) =>{
    const id = req.params.id;
    const User = req.user;
    const Comment = await comment.findById(id);

    if (!Comment) {
        res.status(400).json({mess: `comment of this id ${id} can't be found`});
    }

    try {
        if (comment.userid !== User._id) {
            res.status(400).json({mess: `you can't delete comment that is not yours`});
        }

        await Comment.deleteOne();
        res.status(200).json({mess: Comment});

    } catch (error) {
        console.log(error)
        res.status(500).json({mess: error.message});
    }
};

module.exports = {
    postComment,
    getAllComment,
    getComment,
    updateComment,
    deleteComment
}