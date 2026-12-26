import  { createContext, useContext , useState } from "react";
const CartContext = createContext();
export function CartProvider({ children }) {
    const [ cart,setCart] = useState([]);
    const addToCart = (product) => {
        setCart((currentCart) => {
            const existingProduct = currentCart.find((item) => item._id === product._id);
            if (existingProduct) {
                return currentCart.map((item) =>
                    item._id === product._id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...currentCart, { ...product, quantity: 1 }];
        

        });
        window.alert(`${product.name} added to your order!`);
    };
    const removeFromCart = (productId) => {
        setCart((currentCart) => currentCart.filter((item) => item._id !== productId));
    };
    const updateQuantity = (productId, quantity) => {if (quantity < 1) return ;
        setCart((currentCart) =>
            currentCart.map((item) =>
                item._id === productId ? { ...item, quantity } : item
            )
        );
    };
    const clearCart = () => setCart([]);
    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
    return useContext(CartContext);
}