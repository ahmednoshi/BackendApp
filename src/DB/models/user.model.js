import { DataTypes } from "sequelize";
import { sequelize } from "../connectionDB.js";
import { postModel } from "./post.model.js";
import { commentModel } from "./comments.js";


export const userModel = sequelize.define("users", {
  
    name : {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
            checkNameLength(value) {
            if (value.length < 2) {
                throw new Error('Name must be at least 2 characters long.');
            }
        }


        }

    },

    email : {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
            notEmpty: true,
        }
    },

    password : {
        type: DataTypes.STRING,
        allowNull: false,
        validate:{
            notEmpty: true,
              checkPasswordLength(value) {
            if (value.length < 6) {
                throw new Error('Password must be at least 6 characters long.');
            }
        }
        }

    },



    role : {
        type: DataTypes.ENUM('user', 'admin'),
        defaultValue: 'user',
    }




})


userModel.hasMany(postModel, { foreignKey: "userId" });
postModel.belongsTo(userModel, { foreignKey: "userId" });

userModel.hasMany(commentModel, { foreignKey: 'userId' }); 
commentModel.belongsTo(userModel, { foreignKey: 'userId' });


