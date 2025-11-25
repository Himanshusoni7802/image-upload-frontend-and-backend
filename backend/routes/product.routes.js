

import express from "express";
import { createProduct, getAllproducts, updateProduct,getSingleProduct,deleteProduct,productByCategory } from "../controllers/product.controller.js";

const productrouter = express.Router() ;


productrouter.post('/create',createProduct);


productrouter.get('/allproduct',getAllproducts);


productrouter.patch('/updateproduct/:id',updateProduct);

productrouter.get('/getsingle/:id',getSingleProduct);


productrouter.delete('/deleteproduct/:id',deleteProduct);

productrouter.get('/productcategory/:category',productByCategory);





export default productrouter ;
