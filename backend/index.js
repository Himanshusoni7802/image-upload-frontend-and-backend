
import express from "express";

import dotenv from "dotenv" ;

import connectDb from "./utils/db.js";

import productrouter from "./routes/product.routes.js";

import fileUpload from "express-fileupload";

import {v2 as cloudinary} from "cloudinary";

import cors from "cors";



dotenv.config() ;


connectDb();


const app = express() ;



app.use(express.json());

app.use(cors());


app.use(fileUpload({
    useTempFiles:true,
    tempFileDir:"./temp"
}))


cloudinary.config({
   cloud_name :process.env.CLOUD_NAME,
   api_key:process.env.CLOUD_API_KEY,
   api_secret:process.env.CLOUD_API_SECRET
})

app.use('/api',productrouter)

app.get('/',(req,res)=>{

  res.send('Hello from api');

})



app.listen(process.env.PORT,()=>{

      console.log(`server is running at port no ${process.env.PORT}`);

})