import Product from "../models/product.models.js"

import {v2 as cloudinary} from "cloudinary";




export const createProduct = async(req,res)=>{

  try {

    if(!req.files || Object.keys(req.files).length === 0){

      return res.status(400).json({messsage:"Photo is required "})
    }

    const {photo} = req.files ;

    const allowedFormates = ["image/jpeg","image/png","image/webp"]


    if(!allowedFormates.includes(photo.mimetype)){

      return  res.status(400).json({message:"Invalid photo formate"})
    }

    const {name,price,description,category} = req.body ;


    const cloudinaryResponse = await cloudinary.uploader.upload(photo.tempFilePath)

    if(!cloudinaryResponse || cloudinaryResponse.error){

         console.log(cloudinaryResponse.error);

    }


    const newproduct = await Product.create({
          name,
          price,
          description,
          category,
          photo:{
              public_id :cloudinaryResponse.public_id ,
              url:cloudinaryResponse.url
          }

    })


    await newproduct.save();


    return res.json({newproduct});





  } catch (error) {

    console.log(error)
  }
}



export const getAllproducts = async(req,res)=>{

       try {

        const data = await Product.find({}) ;

        res.json({allproduct : data});


       } catch (error) {

           console.log(error) ;


       }
}


export const productByCategory = async(req,res)=>{

  console.log("----------------->");
  
     try {

      const {category} = req.params ;

      console.log("category",category);


      const findCat = await Product.find({category});

      if(!findCat){

          return res.json({message:"Product is not found about this category."});
      }



      res.status(200).json({data : findCat});




     } catch (error) {

      console.log(error);

     }
}


export const getSingleProduct = async(req,res)=>{

    try {
         //console.log(req.params);

      const {id} = req.params;

      console.log(id) ;

      const data = await Product.findById(id) ;


      console.log(data) ;

     res.json({data});




    } catch (error) {

      console.log(error);


    }
}










export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Get product
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const { name, price, description, category } = req.body;
    let photoData = product.photo; // keep old photo by default

    // ✔ If new image uploaded
    if (req.files && req.files.photo) {
      const { photo } = req.files;

      const allowedFormats = ["image/jpeg", "image/png", "image/webp"];
      if (!allowedFormats.includes(photo.mimetype)) {
        return res.status(400).json({ message: "Invalid photo format" });
      }

      // Delete old image from Cloudinary
      if (product.photo && product.photo.public_id) {
        await cloudinary.uploader.destroy(product.photo.public_id);
      }

      // Upload new photo
      const cloudRes = await cloudinary.uploader.upload(photo.tempFilePath);

      photoData = {
        public_id: cloudRes.public_id,
        url: cloudRes.secure_url
      };
    }

    // Update product data
    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        name,
        price,
        description,
        category,
        photo: photoData,
      },
      { new: true }
    );

    return res.status(200).json({
      message: "Product updated successfully",
      updatedProduct,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Server error" });
  }
};



export const deleteProduct = async(req,res)=>{

      try {

          const {id} = req.params ;

          const exit = await Product.findByIdAndDelete(id);

          res.status(200).json({message:"product deleted successfully"});


      } catch (error) {

        console.log(error);

      }
}
