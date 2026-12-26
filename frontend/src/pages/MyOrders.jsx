
import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/MyOrders.css";

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get("/orders/my-orders");
                setOrders(response.data);
            } catch {
                setError("Failed to load your orders.");
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);
    if (loading) return <p className="orders-message">Loading orders...</p>;
    if (error) return <p className="orders-message">{error}</p>;

    return (
        <div className="my-orders-page">
            <h1>My Orders</h1>

            {orders.length === 0 ? (
                <p className="orders-message">You haven't placed any orders yet.</p>
            ) : (
                <div className="my-orders-list">
                    {orders.map((order) => (
                        <div className="my-order-card" key={order._id}>
                            <div className="order-header">
                                <h3>Order #{order._id.slice(-6)}</h3>
                                <span className={`order-status ${order.status.toLowerCase()}`}>
                                    {order.status}
                                </span>
                            </div>

                            <p>
                                Date: {new Date(order.createdAt).toLocaleDateString()}
                            </p>

                            <div className="order-products">
                                {order.products.map((item, index) => (
                                    <p key={index}>
                                        {item.product?.name || "Product"} × {item.quantity}
                                    </p>
                                ))}
                            </div>

                            {order.deliveryAddress && (
                                <p>Address: {order.deliveryAddress}</p>
                            )}

                            <strong>Total: {order.totalPrice.toFixed(2)} TND</strong>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
export default MyOrders;
