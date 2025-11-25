
import axios from "axios" ;
import { useEffect ,useState} from "react";

import { Link } from "react-router-dom";
import Navbar from "./Navbar";


import image1 from "../../public/orange.jpeg";





const AllProduct = ()=>{

  const [data,setData] = useState([]) ;



  const fetchProduct = async()=>{

       try {

        const res = await axios.get('http://localhost:3400/api/allproduct');

      setData(res?.data?.allproduct);


       } catch (error) {
             console.log(error);

       }
  }

  useEffect(()=>{
       fetchProduct() ;

  },[])


  const handleDelete = async(id)=>{

     try {

          const res = await axios.delete(`http://localhost:3400/api/deleteproduct/${id}`);

          console.log("res from delete api",res) ;

          alert("product deleted successfully !");





     } catch (error) {

          console.log(error);

     }

  }


     return(

          <div>

          <Navbar />

        <div style={{display:"flex" ,flexWrap:"wrap" ,    justifyContent:"center" ,alignItems:"center"}}>

          {
              data.map((item)=>(
                  <div style={{width:"400px",height:"350px" ,border:"1px solid black",margin:"10px" }}>

                        <h1>{item.name}</h1>
                        <img style={{width:"100px", height:"100px"}} src={item.photo.url} alt="image" />
                        <h2>₹{item.price}</h2>

                        <article>{item.description}</article>

                        <Link to={`/product/${item._id}`}>update</Link>

                        <button onClick={()=>handleDelete(item._id)}>delete</button>

                  </div>
              ))
          }


        </div>


       <Link to="/sweet"><img src={image1} /></Link>

        </div>
     )
}

export default AllProduct ;
