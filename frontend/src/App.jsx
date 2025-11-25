import { Route, Routes } from "react-router-dom";
//import AddProduct from "./components/AddProduct";

import AllProduct from "./components/AllProducts";
import UpdateProduct from "./components/UpdateProduct";
import Navbar from "./components/Navbar";
import AddProduct from "./components/AddProduct";
import DummyComp from "./components/DummyComp";




const App = ()=>{

     return (
        <div>
               

               {/* <AddProduct/> */}


               {/* <AllProduct/> */}

               <Routes>
                  <Route path="/" element={<AllProduct />} />

                 <Route path='/product/:id' element={<UpdateProduct />} />

                 <Route path="/create" element={<AddProduct />} />

                 <Route path="/sweet" element={<DummyComp />} />

               </Routes>



        </div>
     )
}


export default App ;
