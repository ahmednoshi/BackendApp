import express from 'express';
import { boostrap } from './app.controller.js';



const app =  express()

const port = 3100

boostrap(app, express);





app.listen(port,() =>{
    console.log(`Server is running on port ${port}`)
})