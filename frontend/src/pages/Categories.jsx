
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Categories.css";

function Categories() {
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const response = await api.get("/categories");
                setCategories(response.data.categories || response.data);
            } catch {
                setError("Unable to load categories.");
            }
        };
        loadCategories();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this category?")) return;

        try {
            await api.delete(`/categories/${id}`);
            setCategories(categories.filter((cat) => cat._id !== id));
        } catch (error) {
            setError(error.response?.data?.message || "Unable to delete category.");
        }
    };
    return (
        <div className="categories-page">
            <div className="categories-header">
                <div>
                    <h1>Categories</h1>
                    <p>Manage your product categories.</p>
                </div>
                <button onClick={() => navigate("/admin/categories/create")}>
                    + Add Category
                </button>
            </div>

            {error && <p className="error-message">{error}</p>}

            <div className="categories-list">
                <h2>All Categories ({categories.length})</h2>

                {categories.length === 0 ? (
                    <p>No categories found.</p>
                ) : (
                    categories.map((category) => (
                        <div className="category-item" key={category._id}>
                            <div>
                                <h3>{category.name}</h3>
                                <p>{category.description}</p>
                            </div>

                            <div className="category-actions">
                                <button className="edit-btn" onClick={() => navigate(`/admin/categories/edit/${category._id}`)}>
                                    Edit
                                </button>
                                <button className="delete-btn" onClick={() => handleDelete(category._id)}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Categories;
