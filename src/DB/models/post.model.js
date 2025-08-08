import { DataTypes } from "sequelize";
import { sequelize  } from "../connectionDB.js";
import { commentModel } from "./comments.js";

export const postModel = sequelize.define("posts", {
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [2, 50], // Title must be between 2 and 50 characters
            notEmpty: true,
        }
    },


    userId : {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'users', // Assuming 'users' is the name of the user model
            key: 'id'
        },
        validate: {
            isInt: true, // Ensure userId is an integer
            notEmpty: true,
        }
    },


    content: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
            len: [2, 1000], // Content must be between 2 and 1000 characters
            notEmpty: true,
        }
    }


})


postModel.hasMany(commentModel, { foreignKey: "postId" });
commentModel.belongsTo(postModel, {foreignKey: "postId"})


