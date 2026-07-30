// import { useEffect,useState } from "react";
// import api from "../api/axios";
// import { useNavigate, useParams } from "react-router-dom";

// export default function EditProduct(){
//     const { id } = useParams();
//     const navigate = useNavigate();
//     const [form, setForm] = useState({
//     title: "",
//     description: "",
//     price: "",
//     category: "",
//     image: "",
//     stock: "",
//   });

//   const allowedFields = ["title", " description"," price", "category", " image", "stock"]

//   const loadeProduct = async () =>{
//      const response = await api.get("/products");
//      const product = res.data.find((p) => p.id === parseInt(id));
//      setForm(product);
//   }
//   useEffect(()=>{
//     loadeProduct();
//   }, []);

//   const handleChange = (e) =>{
//     setForm({
//         ...form,
//         [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) =>{
//     e.preventDefault();
//     try{
//        await api.put('/products/edit/${id}', form); 
//        alert("Product update successfully!");
//        navigate("/admin/product");
//     };
//   return(
//     <div className="max-w-lg mx-auto mt-10 bg-white p-6 shadow rounded">
//         <h2 className="text-2xl front-bold mb-6">Edit Product</h2>
//         <form onSubmite={handleSubmit} className="space-y-3">
//             {
//                 Object.keys(form).map((key) =>{
//                     allowedFields.includes(key) &&
//                     <input
//                     key={key}
//                     name={key}
//                     value={form[key]}
//                     onChange={handleChange}
//                     placeholder={key}
//                     className="w-full p-2 border border-gray-300">

//                     </input>
//                 })
//             }
//             <button type="submit" className="w-full bg-blue-500 text-white">
//                 Update Product
//             </button>
//         </form>
//     </div>
//   );

// };

import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
  });

  const allowedFields = ["title", "description", "price", "category", "image", "stock"];

  const loadProduct = async () => {
    try {
      const response = await api.get(`/products/${id}`); // ✅ baseURL already has /api
      setForm(response.data);
    } catch (err) {
      console.error("Error loading product:", err);
    }
  };

  useEffect(() => {
    loadProduct();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/products/edit/${id}`, form); // ✅ baseURL already has /api
      alert("Product updated successfully!");
      navigate("/admin/products");
    } catch (err) {
      console.error("Error updating product:", err.response?.data || err.message);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 shadow rounded">
      <h2 className="text-2xl font-bold mb-6">Edit Product</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        {Object.keys(form).map((key) =>
          allowedFields.includes(key) ? (
            <input
              key={key}
              name={key}
              value={form[key]}
              onChange={handleChange}
              placeholder={key}
              className="w-full p-2 border border-gray-300 rounded"
            />
          ) : null
        )}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Update Product
        </button>
      </form>
    </div>
  );
}
