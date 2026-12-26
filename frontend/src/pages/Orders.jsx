
import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Orders.css";

function Orders() {
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadOrders = async () => {
            try {
                const response = await api.get("/orders");
                setOrders(response.data.orders || response.data);
            } catch {
                setError("Unable to load orders.");
            }
        };

        loadOrders();
    }, []);

    const handleStatusChange = async (id, status) => {
        try {
            const response = await api.put(`/orders/${id}/status`, { status });

            setOrders((currentOrders) =>
                currentOrders.map((order) =>
                    order._id === id
                        ? { ...order, status: response.data.order?.status || status }
                        : order
                )
            );
        } catch (error) {
            setError(error.response?.data?.message || "Unable to update order.");
        }
    };

    return (
        <div className="orders-page">
            <h1>Orders</h1>
            <p>View and manage customer orders.</p>

            {error && <p className="error-message">{error}</p>}

            <div className="orders-list">
                {orders.map((order) => (
                    <div className="order-card" key={order._id}>
                        <div className="order-header">
                            <h3>Order #{order._id.slice(-6)}</h3>
                            <strong>{order.totalPrice} TND</strong>
                        </div>

                        <p>
                            Customer: {order.user?.name || "Unknown"}
                        </p>

                        <div className="order-products">
                            <strong>Products:</strong>

                            {order.products.map((item, index) => (
                                <p key={item._id || index}>
                                    {item.product?.name || "Product unavailable"}
                                    {" × "}
                                    {item.quantity}
                                </p>
                            ))}
                        </div>

                        <div className="order-status">
                            <label>Status: </label>

                            <select
                                value={order.status}
                                onChange={(e) =>
                                    handleStatusChange(order._id, e.target.value)
                                }
                            >
                                <option value="Pending">Pending</option>
                                <option value="Preparing">Preparing</option>
                                <option value="Ready">Ready</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>
                    </div>
                ))}

                {orders.length === 0 && (
                    <p>No orders found.</p>
                )}
            </div>
        </div>
    );
}

export default Orders;

