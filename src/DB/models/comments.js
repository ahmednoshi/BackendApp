import { sequelize } from "../connectionDB.js";
import { DataTypes } from "sequelize";

export const commentModel = sequelize.define("comments", {
    content : {
        type : DataTypes.TEXT,
    },

    postId :{
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'posts', // Assuming 'posts' is the name of the post model
            key: 'id'
        },
        validate: {
            isInt: true, // Ensure postId is an integer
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
    }


})