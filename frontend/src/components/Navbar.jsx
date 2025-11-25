import { Link } from "react-router-dom";
import AddProduct from "./AddProduct.jsx"




const Navbar = ()=>{

      return(

          <div style={{width:"70px" , height:"60px",border:"1px solid black", borderRadius:"10px" }}>

             <Link to={'/create'} element={<AddProduct />} >Add Product</Link>
          </div>
      )
}


export default Navbar ;
