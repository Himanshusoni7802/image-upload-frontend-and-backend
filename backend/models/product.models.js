




import mongoose from "mongoose" ;


const productSchema = new mongoose.Schema({
     name:{
        type:String
     },
     price:{
        type:Number
     },
     description:{
        type:String
     },
     category:{
        type:String
     },
     photo:{
        public_id:{
            type:String
        },
        url:{
            type:String
        }
     }
},{timestamps:true})


const Product = mongoose.model("Product",productSchema);

export default Product ;

