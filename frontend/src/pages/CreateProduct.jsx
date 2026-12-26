
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "../styles/Products.css";
function CreateProduct() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [categories, setCategories] = useState([]);
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = Boolean(id);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get("/categories");
                setCategories(response.data.categories || response.data);

                if (isEditing) {
                    const response = await api.get(`/products/${id}`);
                    const product = response.data.product || response.data;

                    setName(product.name);
                    setDescription(product.description);
                    setPrice(product.price);
                    setCategory(product.category?._id || product.category);

                    if (product.image) {
                        setImagePreview(product.image);
                    }
                }
            } catch {
                setError("Unable to load product information.");
            }
        };

        fetchData();
    }, [id, isEditing]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const formData = new FormData();
        formData.append("name", name);
        formData.append("description", description);
        formData.append("price", price);
        formData.append("category", category);

        if (image) formData.append("image", image);

        try {
            if (isEditing) {
                await api.put(`/products/${id}`, formData);
            } else {
                await api.post("/products", formData);
            }

            navigate("/admin/products");
        } catch (error) {
            setError(error.response?.data?.message || "Unable to save product.");
        }
    };

    return (
        <div className="create-product">
            <h1>{isEditing ? "Edit Product" : "Create Product"}</h1>

            {error && <p className="error-message">{error}</p>}

            <form className="product-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Product name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Product description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Price in TND"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    min="0"
                    step="0.01"
                    required
                />

                <select value={category} onChange={(e) => setCategory(e.target.value)} required>
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                        <option key={cat._id} value={cat._id}>
                            {cat.name}
                        </option>
                    ))}
                </select>

                <label>Product Image</label>
                <input
                    type="file"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={handleImageChange}
                    required={!isEditing}
                />

                {imagePreview && (
                    <img src={imagePreview} alt="Product preview" className="image-preview" />
                )}

                <button type="submit">
                    {isEditing ? "Update Product" : "Create Product"}
                </button>

                <button type="button" className="cancel-btn" onClick={() => navigate("/admin/products")}>
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default CreateProduct;
