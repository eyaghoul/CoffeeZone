import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "../styles/Categories.css";
function CreateCategory(){
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = Boolean(id);
    useEffect(() => {
        if (id) {
            const loadCategory = async () => {
                try {
                    const response = await api.get("/categories");
                    const categories = response.data.categories || response.data;
                    const category = categories.find((cat) => cat._id === id);

                    if (category) {
                        setName(category.name);
                        setDescription(category.description || "");
                    } else {
                        setError("Category not found.");
                    }
                } catch {
                    setError("Unable to load category.");
                }
            };
            loadCategory();
        }
    }, [id]);
        const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            if (isEditing) {
                await api.put(`/categories/${id}`, { name, description });
            } else {
                await api.post("/categories", { name, description });
            }

            navigate("/admin/categories");
        } catch (error) {
            setError(error.response?.data?.message || "Unable to save category.");
        }
    };
    return (
        <div className="create-category">
            <h1>{isEditing ? "Edit Category" : "Create Category"}</h1>
            {error && <p className="error-message">{error}</p>}
            <form className="category-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Category name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Category description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button type="submit">
                    {isEditing ? "Update Category" : "Create Category"}
                </button>

                <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => navigate("/admin/categories")}
                >
                    Cancel
                </button>
            </form>
        </div>
    );
}
export default CreateCategory;