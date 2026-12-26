const User = require("../models/userModel");
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch users",   
            error: error.message
        });
    } 
      
};
const updateUser = async (req, res) => {
    try {
        const { name, email, role } = req.body;

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Validate required fields
        if (!name || !email || !role) {
            return res.status(400).json({
                message: "Please provide name, email and role"
            });
        }

        if (!["user", "admin"].includes(role)) {
            return res.status(400).json({
                message: "Invalid role"
            });
        }

        // Prevent changing your own admin role
        if (
            user._id.toString() === req.user._id.toString() &&
            role !== "admin"
        ) {
            return res.status(400).json({
                message: "You cannot change your own admin role"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Check if email is already used
        const existingUser = await User.findOne({
            email: normalizedEmail,
            _id: { $ne: user._id }
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Email is already in use"
            });
        }

        user.name = name.trim();
        user.email = normalizedEmail;
        user.role = role;

        await user.save();

        res.status(200).json({
            message: "User updated successfully",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a user
const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Prevent admin from deleting their own account
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({
                message: "You cannot delete your own account"
            });
        }

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllUsers,
    updateUser,
    deleteUser
};
