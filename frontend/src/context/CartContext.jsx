import { createContext, useState } from "react";
import toast from "react-hot-toast";


export const CartContext = createContext();

const CartProvider = ({children}) => {

    const [cartItem, setCartItem] = useState([]);

    const addToCart = (service) => {
        setCartItem((prev) => [...prev, service]);
    }

    const removeCart = (id) => {
        setCartItem((prev) => prev.filter((item) => item.id !== id));
        toast.success("Service removed")
    }

    const cartCount = cartItem.length;

    const clearCart = () => {
    setCartItem([]);
  };

    return (
        <CartContext.Provider value={{cartItem, addToCart, removeCart, cartCount, clearCart}}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider;