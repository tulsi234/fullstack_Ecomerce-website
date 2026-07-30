// import { useState } from "react";
// import api from "../api/axios";
// import { useNavigate } from "react-router-dom";

// export default function CheckoutAddress(){
//    const userId = localStorage.getItem("userId"); 
//    const navigate = useNavigate();

//    const [ from, setFrom ] = useState({
//     fullName:"",
//     phone:"",
//     addressLine:"",
//     city:"",
//     state:"",
//    pincode:"",

//    });

//    const handleChnage = (e) =>{
//     setFrom({
//         ...from,
//         [e.target.name]: e.target.value
//     });
//    };

//    const saveAddress = async(e) =>{
//     await api.post("/adress/add",{
//         ...from,
//         userId,
//     });
//      navigate("checkout/");
//    }

//    return(
//     <div className="max-w-xl mx-auto p-6">
//         <h1 className="text-2xl font-bold mb-4">Delivery Address</h1>
//         <form onSubmit={saveAddress}>
//         {
//           Object.keys(from).map((key) =>{
//             <input
//             key={key}
//             name={key}
//             placeholder={key}
//              value={form[key]}
//             onChange={handleChnage}
//             className="w-full p-2 border border-gray-300 rounded mb-2"/>
//           })
//         }
//         <button onClick={saveAddress}
//         className="w-full bg-blue-500 text-white p-2 rounded">Save Address</button>
//         </form>
//     </div>
//    );

   
// }


import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function CheckoutAddress() {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const saveAddress = async (e) => {
    e.preventDefault();
    try {
      await api.post("/address/add", {
        ...form,
        userId,
      });
      navigate("/checkout");
    } catch (err) {
      console.error("Error saving address:", err);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Delivery Address</h1>
      <form onSubmit={saveAddress}>
        {Object.keys(form).map((key) => (
          <input
            key={key}
            name={key}
            placeholder={key}
            value={form[key]}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded mb-2"
          />
        ))}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Save Address
        </button>
      </form>
    </div>
  );
}
