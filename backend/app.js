import express, { urlencoded } from "express"
import { createServer } from "node:http"
import "dotenv/config";
import mongoose from "mongoose"
import { Server } from "socket.io"
import cors from "cors"
import { connectToSocket } from "./src/controllers/socketManager.js";
import userRoutes from "./src/routes/userRoutes.js"

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.use(cors());
app.use(express.json())
app.use(express.json({urlencoded:true}))

app.use("/api/v1/users",userRoutes)

app.set("port", (process.env.PORT || 8000));

app.use((req,res)=>{
    res.status(400).json({"message":"Page not Found"})
})

const start = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("successfully connected with DB");

    } catch (error) {
        console.log(error);

    }
    server.listen(app.get("port"), () => {
        console.log("server is running on 8000");
    })
}


start();





