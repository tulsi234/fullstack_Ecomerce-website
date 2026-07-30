import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const userId = localStorage.getItem("userId");
  const [address, setAddress] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) {
      navigate("/");
      return;
    }

    // Fetch cart
    api.get(`/cart/${userId}`).then((res) => setCart(res.data));

    // Fetch addresses
    api.get(`/address/${userId}`).then((res) => {
      setAddress(res.data);
      if (res.data.length > 0) {
        setSelectedAddress(res.data[0]); 
      }
    });
  }, [userId, navigate]);

  if (!cart) {
    return <div>Loading...</div>;
  }

  // Calculate total
  const total = cart.items.reduce(
    (sum, i) => sum + i.quantity * (i.product?.price || i.productId?.price || 0),
    0
  );

  const placeOrder = async () => {
    if (!selectedAddress) {
      alert("Please select an address");
      return;
    }

    try {
      const res = await api.post("/order/place", {
        userId,
        address: selectedAddress, // ✅ send full address object
      });

      // Navigate to success page with orderId
      navigate(`/order/success/${res.data.orderId}`);
    } catch (error) {
      console.error("Order error:", error);
      alert("Failed to place order. Please try again.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      <h2 className="font-semibold mb-2">Select Address</h2>
      {address.map((addr) => (
        <label
          key={addr._id}
          className="block border p-3 rounded cursor-pointer"
        >
          <input
            type="radio"
            name="address"
            checked={selectedAddress?._id === addr._id}
            onChange={() => setSelectedAddress(addr)}
            className="mr-2"
          />
          <strong>{addr.fullName}</strong>
          <p className="text-sm">
            {addr.addressLine}, {addr.city}, {addr.state} - {addr.pincode}
          </p>
          <p className="text-sm">{addr.phone}</p>
        </label>
      ))}

      <h2 className="font-semibold mb-2">Order Summary</h2>
      <p>Total Amount: ₹{total.toFixed(2)}</p>

      <button
        onClick={placeOrder}
        className="mt-4 w-full bg-green-500 text-white p-2 rounded"
      >
        Place Order (COD)
      </button>
    </div>
  );
}



