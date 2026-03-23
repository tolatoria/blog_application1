const post = require("../Schema/blogSchema");

// to create a post
const createPost = async (req, res)=>{
    try {
        const {name, skill, topic, postBody} = req.body;

        const User = req.user;

        if (!name||!skill||!topic||!postBody) {
            res.status(200).json({mess: `all field required`});
        }
        else {
            console.log(User);
            
            const Post = new post({...req.body, userid: User._id});
            await Post.save();
            res.status(200).json(post);        
        }
    } catch (error) {
        console.log(error);
        
        res.status(500).json({mess: error.message})
    }
}

// get all post
const getAllPost = async (req, res)=> {
    try {
        const Post = await post.find().populate("userid", "-password");
        if(!Post) return res.status(400).json({mess: "create a post first"})
        res.status(200).json(Post)
    } catch (error) {
        res.status(500).json({mess: error.message})
    }
}

// get a post
const getPost = async (req, res)=>{
    try {
        const {id} = req.params;
        const Post = await post.findById(id);
        if(!Post) return res.status(400).json({mess: `the post with the id ${id} is not found`});

        res.status(200).json(Post);
    } catch (error) {
        res.status(500).json({mess: error.message})
    }
}

// delete a post
const deletePost = async (req, res)=>{
    const {User} = req.user
    const {id} = req.params;
    const Post = await post.findById(id);
    if(!Post) return res.status(400).json({mess: `the post with this id ${id} not found`})
    try{
        if(Post.userid !== User._Id){
            res.status(401).json({mess: "you can't delete a post that isn't yours"})
        }
        await Post.deleteOne();
        res.status(200).json(Post);
    } 
    catch (error) {
        res.status(500).json({mess: error.message})
    }
}

// update the post
const updatePost = async (req, res)=>{
    const {User} = req.user
    const {name, skill, topic, postBody} = req.body;
    const {id} = req.params;

    const Post = await post.findById(
        id,
        {name, skill, topic, postBody},
        {new: true}
    )
    if(!Post) return res.status(400).json({mess: `the post with this id ${id} is not found, so they can't be any update`});

    try {
       if (Post.userid !== User._id) {
            res.status(401).json({mess: `you can't update the post that doesn't belong to you`})
       } 
        await Post.updateOne();
        res.status(200).json(Post);
    } catch (error) {
        res.status(500).json({mess: error.message})
    }
}
module.exports = {
    createPost,
    getAllPost,
    getPost,
    deletePost,
    updatePost
}