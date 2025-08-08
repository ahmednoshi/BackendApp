import { Sequelize } from "sequelize";

export const sequelize = new Sequelize( "s_ass7", "root", "",{
    host: "localhost",
    dialect: "mysql",
})

export const connectionDB = async () => {
    await sequelize.authenticate()
        .then(() => {
            console.log("Connection has been established successfully.");
        })
        .catch((error) => {
            console.error("Unable to connect to the database:", error);
        }); 
    
}



 export const cheakDB = async () => {
  await sequelize.sync({alter: false ,  force: false }).then(() => {
    console.log('connected successfully.');
  }).catch(err => {
    console.error('Error synchronizing models:', err);
  });
 }
