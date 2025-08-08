import {commentModel} from "../../DB/models/comments.js";
import { Op, Sequelize } from "sequelize";
import { postModel } from "../../DB/models/post.model.js";
import { userModel } from "../../DB/models/user.model.js";



export const createComment = async (req, res) => {
    const { content, postId, userId } = req.body;

    try {
        if (!content || !postId || !userId) {
            return res.status(400).json({ message: "Content, postId, and userId are required" });
        }

        const newComment = await commentModel.create({
            content,
            postId,
            userId
        });

        return res.status(201).json({
        message: "Comment created",
        comment: newComment
        });


    } catch (error) {
        if (error instanceof Sequelize.ValidationError) {
            return res.status(400).json({ message: error.errors[0].message });
        }
        console.error("Error creating comment:", error);
        return res.status(500).json({ message: "Internal server error" });
    }


}


export const updateComment = async (req, res) => {
    const id = req.params.id;
    const { content, userId } = req.body;

    try {
        if (!content || !userId) {
            return res.status(400).json({ message: "Content and userId are required" });
        }

        if (isNaN(id)) {
            return res.status(400).json({ message: "Invalid comment ID" });
        }

        const comment = await commentModel.findByPk(id);

        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        if (comment.userId != userId) {
            return res.status(403).json({ message: "You do not have authorization to update this comment" });
        }

        comment.content = content;
        await comment.save();

        return res.status(200).json({
            message: "Comment updated successfully",
            comment
        });

      
    } catch (error) {
        console.error("Error updating comment:", error);
        return res.status(500).json({ message: "Internal server error" });
    }

}


export const findOrCreateComment = async (req, res) => {
  const { content, postId, userId } = req.body;

  try {
    if (!content || !postId || !userId) {
      return res.status(400).json({
        message: "Content, postId, and userId are required"
      });
    }

    const post = await postModel.findByPk(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

   
    const [comment, created] = await commentModel.findOrCreate({
      where: { content, postId, userId },
      defaults: { content, postId, userId }
    });

    return res.status(200).json({
      message: created ? "Comment created successfully" : "Comment already exists",
      comment,
      created
    });

  } catch (error) {
    console.error("Error finding or creating comment:", error);
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};



export const searchComments = async (req, res) => {
  try {
    const { word } = req.query;

    if (!word) {
      return res.status(400).json({ message: "Please provide a word in the URL" });
    }

    const result = await commentModel.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`
        }
      }
    });

    return res.status(200).json({
      message: `Found ${result.count} comment(s) containing the word "${word}"`,
      count: result.count,
      comments: result.rows
    });

  } catch (error) {
    console.error("Error fetching comments:", error.message);
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};



export const getCommentsForPost = async (req, res) => {
  try {
    const { postId } = req.params;

    if (!postId) {
      return res.status(400).json({ message: "Please provide a post ID" });
    }

    const comments = await commentModel.findAll({
      where: { postId },
      order: [['createdAt', 'DESC']], // من الأحدث للأقدم
      limit: 3 // هات 3 بس
    });

    return res.status(200).json({
      message: `Latest 3 comments for post ${postId}`,
      comments
    });

  } catch (error) {
    console.error("Error fetching comments:", error.message);
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};


export const getCommentById = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await commentModel.findByPk(id, {
      include: [
        {
          model: userModel,
          attributes: ['id', 'name'] // أو أي أعمدة من جدول users
        },
        {
          model: postModel,
          attributes: ['id', 'title']
        }
      ]
    });

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    return res.status(200).json({
      message: "Comment fetched successfully",
      comment
    });

  } catch (error) {
    console.error("Error fetching comment:", error.message);
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};