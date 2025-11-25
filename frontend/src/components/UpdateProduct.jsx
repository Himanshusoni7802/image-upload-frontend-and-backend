
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useParams, useNavigate } from "react-router-dom";

// const UpdateProduct = () => {

//   const { id } = useParams(); // get product id from URL

//   console.log("id from frontedn ",id) ;


//   const navigate = useNavigate();

//   const [product, setProduct] = useState({
//     name: "",
//     price: "",
//     description: "",
//     category: "",
//   });
//   const [photoFile, setPhotoFile] = useState(null);
//   const [photoPreview, setPhotoPreview] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // Fetch existing product data
//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const { data } = await axios.get(`http://localhost:3400/api/getsingle/${id}`);

//         console.log("data from frontend",data)

//         setProduct(data.product);




//         setPhotoPreview(data.product.photo?.url || null);
//       } catch (error) {
//         console.log(error);
//         alert("Failed to fetch product");
//       }
//     };

//     fetchProduct();
//   }, [id]);

//   // Handle form submit
//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const formData = new FormData();
//       formData.append("name", product.name);
//       formData.append("price", product.price);
//       formData.append("description", product.description);
//       formData.append("category", product.category);

//       if (photoFile) {
//         formData.append("photo", photoFile); // attach new photo
//       }

//       const response = await axios.patch(
//         `http://localhost:3400/api/updateproduct/${id}`,
//         formData,
//         {
//           headers: { "Content-Type": "multipart/form-data" },
//         }
//       );

//       alert(response.data.message);
//       // redirect after update
//     } catch (error) {
//       console.log(error);
//       alert("Failed to update product");
//     }

//     setLoading(false);
//   };

//   // Handle input change
//   const handleChange = (e) => {
//     setProduct({ ...product, [e.target.name]: e.target.value });
//   };

//   if (!product) return <h2>Loading...</h2>  ;

//   return (
//     <div className="max-w-xl mx-auto mt-10 p-6 border rounded shadow">
//       <h1 className="text-2xl font-bold mb-5">Update Product</h1>
//       <form onSubmit={handleUpdate}>

//         <label className="block mb-2 font-semibold">Name</label>
//         <input
//           type="text"
//           name="name"
//           value={product.name}
//           onChange={handleChange}
//           className="w-full border p-2 mb-3"
//           required
//         />

//         <label className="block mb-2 font-semibold">Price</label>
//         <input
//           type="number"
//           name="price"
//           value={product.price}
//           onChange={handleChange}
//           className="w-full border p-2 mb-3"
//           required
//         />

//         <label className="block mb-2 font-semibold">Category</label>
//         <input
//           type="text"
//           name="category"
//           value={product.category}
//           onChange={handleChange}
//           className="w-full border p-2 mb-3"
//         />

//         <label className="block mb-2 font-semibold">Description</label>
//         <textarea
//           name="description"
//           value={product.description}
//           onChange={handleChange}
//           className="w-full border p-2 mb-3"
//           rows="4"
//         />

//         {/* Photo Preview */}
//         {photoPreview && (
//           <img
//             src={photoPreview}
//             alt="Preview"
//             className="w-40 h-40 mb-3 rounded border object-cover"
//           />
//         )}

//         <label className="block mb-2 font-semibold">Upload New Photo</label>
//         <input
//           type="file"
//           accept="image/*"
//           onChange={(e) => {
//             const file = e.target.files[0];
//             setPhotoFile(file);
//             setPhotoPreview(URL.createObjectURL(file));
//           }}
//           className="w-full border p-2 mb-5"
//         />

//         <button
//           type="submit"
//           disabled={loading}
//           className="bg-blue-600 text-white w-full py-2 rounded"
//         >
//           {loading ? "Updating..." : "Update Product"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default UpdateProduct;











import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch existing product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:3400/api/getsingle/${id}`);

        setProduct(data.data);  // ✔ backend returns { data: product }
        setPhotoPreview(data.data.photo?.url || null);

      } catch (error) {
        console.log(error);
        alert("Failed to load product");
      }
    };

    fetchProduct();
  }, [id]);

  // Handle form submit
  const handleUpdate = async (e) => {
    e.preventDefault();
   // setLoading(true);

    try {
      const formData = new FormData();

      formData.append("name", product.name);
      formData.append("price", product.price);
      formData.append("category", product.category);
      formData.append("description", product.description);

      if (photoFile) {
        formData.append("photo", photoFile);
      }

      const response = await axios.patch(
        `http://localhost:3400/api/updateproduct/${id}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      alert(response.data.message);

      navigate("/"); // redirect if needed

    } catch (error) {
      console.log(error);
      alert("Failed to update product");
    }

    //setLoading(false);
  };

  if (!product) return <h2 className="text-center mt-10">Loading...</h2>;

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-5">Update Product</h1>

      <form onSubmit={handleUpdate}>

        <label className="block mb-2 font-semibold">Name</label>
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={(e) => setProduct({ ...product, name: e.target.value })}
          className="w-full border p-2 mb-3"
          required
        />

        <label className="block mb-2 font-semibold">Price</label>
        <input
          type="number"
          name="price"
          value={product.price}
          onChange={(e) => setProduct({ ...product, price: e.target.value })}
          className="w-full border p-2 mb-3"
          required
        />

        <label className="block mb-2 font-semibold">Category</label>
        <input
          type="text"
          name="category"
          value={product.category}
          onChange={(e) => setProduct({ ...product, category: e.target.value })}
          className="w-full border p-2 mb-3"
        />

        <label className="block mb-2 font-semibold">Description</label>
        <textarea
          name="description"
          value={product.description}
          onChange={(e) => setProduct({ ...product, description: e.target.value })}
          className="w-full border p-2 mb-3"
          rows="4"
        />

        {/* Photo Preview */}
        {photoPreview && (
          <img
            src={photoPreview}
            alt="Product"
            className="w-40 h-40 mb-3 border rounded object-cover"
          />
        )}

        <label className="block mb-2 font-semibold">Upload New Photo</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0];
            setPhotoFile(file);
            setPhotoPreview(URL.createObjectURL(file));
          }}
          className="w-full border p-2 mb-5"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white w-full py-2 rounded"
        >
          {loading ? "Updating..." : "Update Product"}
        </button>
      </form>
    </div>
  );
};

export default UpdateProduct;