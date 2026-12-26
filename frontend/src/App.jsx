
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";

import Navbar from "./components/Navbar";
import AdminLayout from "./Layout/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import { CartProvider } from "./context/CartContext";

// Customer pages
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import MyOrders from "./pages/MyOrders";
import MyFavorites from "./pages/MyFavorites";
// Admin pages
import AdminDashboard from "./pages/AdminDashboard";
import Products from "./pages/Products";
import CreateProduct from "./pages/CreateProduct";
import Categories from "./pages/Categories";
import CreateCategory from "./pages/CreateCategory";
import Orders from "./pages/Orders";
import Users from "./pages/Users";
import EditUser from "./pages/EditUser";

function App() {
    const { user } = useSelector((state) => state.auth);

    return (
        <CartProvider>
            <BrowserRouter>

                {/* Navbar only for customers and visitors */}
                {user?.role !== "admin" && <Navbar />}

                <Routes>

                    {/* Customer routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/menu" element={<Menu />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route
    path="/my-orders"
    element={
        <ProtectedRoute>
            <MyOrders />
        </ProtectedRoute>
    }
/>
                    <Route
                        path="/my-favorites"
                        element={
                            <ProtectedRoute>
                                <MyFavorites />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="/product/:id" element={<ProductDetails />} />
                    <Route
                        path="/cart"
                        element={
                            <ProtectedRoute>
                                <Cart />
                            </ProtectedRoute>
                        }
                    />

                    {/* Admin routes */}
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute adminOnly={true}>
                                <AdminLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<AdminDashboard />} />

                        {/* Customer homepage displayed inside admin layout */}
                        <Route path="home" element={<Home />} />

                        <Route path="products" element={<Products />} />
                        <Route path="products/create" element={<CreateProduct />} />
                        <Route path="products/edit/:id" element={<CreateProduct />} />
                        <Route path="categories" element={<Categories />} />
                        <Route path="categories/create" element={<CreateCategory />} />
                        <Route path="categories/edit/:id" element={<CreateCategory />} />

                        <Route path="orders" element={<Orders />} />
                        <Route path="users" element={<Users />} />
                        <Route path="users/edit/:id" element={<EditUser />} />
                    </Route>

                </Routes>
            </BrowserRouter>
        </CartProvider>
    );
}

export default App;

