import { useState, useEffect } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const loadProducts = async () => {
    const res = await api.get(`/products?search=${search}&category=${category}`);
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, [search, category]);

  const addToCart = async (productId) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Please log in to add item to your cart.");
      return;
    }

    const res = await api.post("/cart/add", { userId, productId });

    const total = res.data.cart.items.reduce(
      (sum, item) => sum + item.productId.price * item.quantity,
      0
    );

    localStorage.setItem("cartCount", total);
    window.dispatchEvent(new Event("cartUpdate"));
  };

  return (
    <div className="p-6">
      {/* Search */}
      <div className="mb-4 flex gap-3">
        <input
          placeholder="Search Products.."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded w-1/2"
        />
        {/* Category Filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="">All Categories</option>
          <option value="Laptop">Laptop</option>
          <option value="Mobile">Mobile</option>
          <option value="Tablets">Tablets</option>
        </select>
      </div>

      {/* Products List */}
      <div className="grid grid-cols-3 md:grid-cols-4 gap-5">
        {products.map((p) => (
          <div key={p._id} className="border p-3 rounded shadow">
            <img
              src={p.image}
              alt={p.title}
              className="w-full h-40 object-cover"
            />
            <h3 className="font-bold mt-2">{p.title}</h3>
            <p>{p.price} ₹</p>
            <Link to={`/product/${p._id}`} className="text-blue-500">
              View
            </Link>

            <button
              onClick={() => addToCart(p._id)}
              className="mt-2 w-full bg-blue-500 text-white rounded py-2 hover:bg-blue-600"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
