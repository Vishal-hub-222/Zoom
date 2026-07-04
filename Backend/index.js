import express from "express";
import mongoose from "mongoose"
import {createServer} from "node:http"
import dotenv from "dotenv"
import {Server} from "socket.io"
import cors from "cors"
import connectToSocket from "./src/controlers/SoketManager.js";
import userRouter from "./src/routes/usersRoutes.js"
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
const app=express();
dotenv.config();
app.use(cors())
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ extended: true, limit: "40kb" }));
const server=createServer(app);
const io=connectToSocket(server);

app.use("/api/v1/users",userRouter);


const mongooURL=process.env.MONGODB_URL;
 const port=process.env.PORT || 3000;
async function main(){
    try{
       await mongoose.connect(mongooURL);
       console.log("mongooDB connected ....")
    }catch(e){
        console.log(e.message);
    }
}
main();

app.get("/",(req,res)=>{
    res.sendFile(join(__dirname, 'index.html'));
})
server.listen(port,()=>{
    console.log("your surver run on the port no 3000...");
})