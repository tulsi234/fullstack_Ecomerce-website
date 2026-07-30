import {Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Navbar(){
    const navigate = useNavigate();
    const [cartCount, setCartCount] = useState(0);
    const userId = localStorage.getItem("userId");

    useEffect(() =>{
        const loadCart = async () =>{
           if(!userId) return setCartCount(0);
           
           const res = await api.get(`/cart/${userId}`);
           const total = res.data.items.reduce(
            (sum,item) => sum + item.quantity, 0
           );
           setCartCount(total);
        }
        loadCart();
        window.addEventListener("cartUpdate", loadCart);

        return () =>{
           window.removeEventListener("cartUpdate", loadCart); 
        }
    }, [userId]);

    const logout = () =>{
        localStorage.clear();
        setCartCount(0);
        navigate("/login");
    }

    return(
        <nav className="flex justify-between p-4 shadow">
            <Link to="/" className="font-bold text-xl">Mohit Store</Link>

            <div className="flex gap-6 items-center"></div>
            <Link to="/cart" className="relative text-xl hover:text-blue-600">
            🛒
            {
               cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                    {cartCount}
                </span>
               )
            }
            </Link>

            {
                !userId?(
                <>
               <Link to="/login" className="text-lg">Login</Link>
              <Link to="/signup" className="text-lg">Signup</Link>
                </>
                ):(
                  <button onClick={logout} className="text-lg">Logout</button>
                )
            }
        </nav>
    )
}

