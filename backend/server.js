import express from "express";
import notesroutes from "../backend/routes/notesroutes.js"
import {connectDB} from "../backend/config/db.js"
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimit.js";
import cors from "cors";

dotenv.config(); // setsup envirnment variables without this the .env and process.env wont work 




const app = express()


// middleware 
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(rateLimiter)


// example of middleware
// app.use((req,resizeBy,next)=>{
// console.log("We Just got a new Request");

// // setTimeout(() => {
    
//     next();
// // }, 4000);


// }
// )


app.use("/api/notes",notesroutes)
// app.get('/api/notes',(req,res)=>{
//     res.send("Hello from the server");
// })

const PORT = process.env.PORT || 3000
connectDB().then(()=>{
app.listen(PORT,()=>{
    console.log("Server is running on port 3000");
})
})
