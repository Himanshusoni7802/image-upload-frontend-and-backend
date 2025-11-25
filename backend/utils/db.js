


import mongoose from "mongoose";


const connectDb = async(req,res)=>{

     try {

       mongoose.connect(`${process.env.MONGO_URI}/imageuploadnewdb`).then(()=>console.log('Db is connected '));


     } catch (error) {

         console.log(error);

     }
}


export default connectDb ;

