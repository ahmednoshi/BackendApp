import {userModel} from './../../DB/models/user.model.js';
 import { Sequelize } from 'sequelize';




// export const SignIn = async(req,res) => {


// }




export const Signup = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const existingUser = await userModel.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }

        // Create new user
        const newUser = await userModel.create({ name, email, password });
        return res.status(201).json({ message: "User added successfully", user: newUser });
    } catch (error) {

        if(error instanceof Sequelize.ValidationError) {
            return res.status(400).json({ message: error.errors[0].message });
        } 


        console.error("Error creating user:", error);
        return res.status(500).json({ message: "Internal server errorrrr" });
    }
}



export const updateUser = async(req,res) =>{
    const id = req.params.id;
    const { name, email, password } = req.body;
    try{

        const user = await userModel.findByPk(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.name = name || user.name;
        user.email = email || user.email;
        user.password = password || user.password;

        await user.save();
        return res.status(200).json({ message: "User updated successfully", user });

    }
    catch(error){
        console.error("Error updating user:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message });
    }

}





export const findByEmail = async (req,res) => {
    const { email } = req.params;

    try {
        const user = await userModel.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ user });
    } catch (error) {
        console.error("Error finding user by email:", error);
        return res.status(500).json({ message: "Internal server error" });
    }

}


export const findById = async (req , res) => {
    const id  = req.params.id;

    try {
        const user = await userModel.findByPk(id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ user });
    } catch (error) {
        console.error("Error finding user by ID:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

