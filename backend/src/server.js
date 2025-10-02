import express from "express";
import notesRoute from "./routes/notesRoute.js";
import { connectDB } from "./database/db.js";
import { PORT } from "./config/dotenv.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
dotenv.config();

const app = express();

// this is a middle ware that parses the json payload from the requests
app.use(express.json());

// to parse the complex incoming data [like rich object and arrays, then use extended: true]
app.use(express.urlencoded({extended: false}));

// use the ratelimit middleware 
app.use(rateLimiter);

app.use("/api/notes", notesRoute);


// first lets connected to DB, then lets start the server 
connectDB().then(()=>{
    app.listen(PORT, ()=>{
    console.log(`server listening on port ${PORT}`);
})
})