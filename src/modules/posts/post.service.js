import { postModel } from "../../DB/models/post.model.js";
import { Sequelize } from "sequelize";
import { userModel } from './../../DB/models/user.model.js';
import { commentModel } from './../../DB/models/comments.js';




export const createPost = async (req , res) => {
    const { title, content, userId } = req.body;

    try {

        if(!title || !content || !userId) {
            return res.status(400).json({ message: "Title, content, and userId are required" });
        }

        const newPost = await postModel.create({
            title,
            content,
            userId
        })
        return res.status(201).json(newPost , { message: "Post created successfully" });


    } catch(error){
        if (error instanceof Sequelize.ValidationError) {
            return res.status(400).json({ message: error.errors[0] });
        }
        console.error("Error creating post:", error);
        return res.status(500).json({ message: "Internal server error" });
    }

   

  
} 


export const deletedPost = async (req,res) =>{
    const id = req.params.postId;
    const {userId} = req.body;



    try {

       
        if (!userId) {
            return res.status(400).json({ message: "User ID is required" });
        }
        if (isNaN(id)) {
            return res.status(400).json({ message: "Invalid post ID" });
        }

        

        



        const post = await postModel.findByPk(id);

        
        

        if (post.userId != userId) {
            return res.status(403).json({ message: "You are not authorized to delete this post" });
        }


        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        await post.destroy();
        return res.status(200).json({ message: "Post deleted successfully" });










    }catch(error){
        if (error instanceof Sequelize.ValidationError) {
            return res.status(400).json({ message: error.errors[0] });
        }
        console.error("Error deleting post:", error);
        return res.status(500).json({ message: "Internal server errorrrr" });
    }
    





}



export const postsDetiles = async (req,res) => {
    try{

    const posts = await postModel.findAll({
    attributes: ['id', 'title'],
    include: [
    {
    model: userModel,
    attributes: ['id', 'name']
    },
    {
    model: commentModel,
    attributes: ['id', 'content']
    }
    ],


    });

    return res.status(200).json({ message: "Posts fetched successfully", posts });

    



    }catch (error){
        console.error("Error fetching post details:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message });
    }

}



export const postsCommentCount = async (req , res) => {
    try {
        const posts = await postModel.findAll({
            attributes: ['id', 'title', [Sequelize.fn('COUNT', Sequelize.col('comments.id')), 'commentCount']],
            include: [{
                model: commentModel,
                attributes: []
            }],
            group: ['posts.id'],
        });

        return res.status(200).json({ message: "Post comment counts fetched successfully", posts });





    }catch (error) {
        console.error("Error fetching post comment count:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message });
    }

}
















