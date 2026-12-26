
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
console.log("MONGO_URI loaded:", !!process.env.MONGO_URI);
console.log("JWT_SECRET loaded:", !!process.env.JWT_SECRET);
// Import database connection
const connectDB = require("./config/db");

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        process.env.FRONTEND_URL
    ].filter(Boolean),
    credentials: true
}));
app.use(express.json());
// Authentication routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/favorites", require("./routes/favoriteRoutes"));
app.get("/", (req, res) => {
    res.send("Welcome to CoffeeZone API!");
});
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`CoffeeZone server running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error("Critical server startup error:", err.message);
        process.exit(1);
    }
};

startServer();
