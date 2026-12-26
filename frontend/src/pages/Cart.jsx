import { useState } from "react";
import { useCart } from "../context/CartContext";
import api from "../services/api";
import "../styles/Cart.css";

function Cart() {
    const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
    const [deliveryAddress, setDeliveryAddress] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const placeOrder = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!deliveryAddress.trim()) {
            setError("Please enter a delivery address.");
            return;
        }

        try {
            setLoading(true);

            const products = cart.map((item) => ({
                product: item._id,
                quantity: item.quantity
            }));

            await api.post("/orders", {
                products,
                deliveryAddress: deliveryAddress.trim()
            });

            clearCart();
            setDeliveryAddress("");
            setMessage("Your order has been placed successfully!");
        } catch (err) {
            setError(err.response?.data?.message || "Failed to place order. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="cart-page">
            <h1>My Cart</h1>

            {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty.</p>
            ) : (
                <>
                    <div className="cart-items">
                        {cart.map((item) => (
                            <div className="cart-item" key={item._id}>
                                <div>
                                    <h3>{item.name}</h3>
                                    <p>{item.price} TND each</p>
                                </div>

                                <div className="quantity-controls">
                                    <button
                                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                        disabled={item.quantity === 1}
                                    >
                                        -
                                    </button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>
                                        +
                                    </button>
                                </div>

                                <strong>{(item.price * item.quantity).toFixed(2)} TND</strong>

                                <button
                                    className="remove-btn"
                                    onClick={() => removeFromCart(item._id)}
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>

                    <h2 className="cart-total">Total: {total.toFixed(2)} TND</h2>

                    <form className="order-form" onSubmit={placeOrder}>
                        <label htmlFor="address">Delivery Address</label>
                        <input
                            id="address"
                            type="text"
                            placeholder="Enter your delivery address..."
                            value={deliveryAddress}
                            onChange={(e) => setDeliveryAddress(e.target.value)}
                            required
                        />

                        {error && <p className="order-error">{error}</p>}
                        {message && <p className="order-success">{message}</p>}

                        <button type="submit" className="place-order-btn" disabled={loading}>
                            {loading ? "Placing Order..." : "Place Order"}
                        </button>
                    </form>
                </>
            )}
        </div>
    );
}

export default Cart;
