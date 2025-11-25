import { useState } from "react";

import axios from "axios"

import { useNavigate } from "react-router-dom";




const AddProduct = ()=>{

  const [form,setForm] = useState({
     name:"",
     price:0,
     description:"",
     category:""
  })


  const navigate = useNavigate() ;



   const [photo,setPhoto] = useState(null);


   const handleChange = (e)=>{

        setForm({...form, [e.target.name] : [e.target.value]})
   }


   const handleImage = (e)=>{

    setPhoto(e.target.files[0]);

   }



   const handleSubmit= async(e)=>{

    e.preventDefault() ;

    if(!photo){

          alert("Image is required ");

    }

    const formData = new FormData() ;

    formData.append("name",form.name);
    formData.append("price",form.price);

    formData.append("description",form.description);

    formData.append("category",form.category);

    formData.append("photo",photo) ;

      try {

          const res = await axios.post('http://localhost:3400/api/create',formData,{headers : { "Content-Type": "multipart/form-data" }})

          alert("product added successfully");

          setForm({});


         // console.log(res?.data?.newproduct) ;


         navigate("/")



      } catch (error) {

            console.log(error);


      }

   }




      return(

            <div style={{padding:"20px", width:"400px"}}>

                <h1>Create Product</h1>

              <form onSubmit={handleSubmit}>



                <input type="text" name="name" value = {form.name} onChange={handleChange} placeholder="Product Name" />

                <input type="number" name="price" value = {form.price} onChange={handleChange} placeholder="Product Price" />


                <textarea  name="description" onChange={handleChange} value={form.description} placeholder="description">

                </textarea>


                <input type="text" name="category" value={form.category} placeholder="category" onChange={handleChange}  />

                <input type="file" onChange={handleImage} accept="image/*" required /><br /><br />


                 <button type="submit" >Add Product</button>

              </form>


            </div>
      )
}


export default AddProduct ;
