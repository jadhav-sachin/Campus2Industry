const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const User = require("./models/userModel.js");
const connectDB = require("./config/db.js");

dotenv.config();

const createAdmin = async () => {
    try {
        await connectDB();

        const hashedPassword = await bcrypt.hash("Admin@123", 10);

        const admin = await User.findOneAndUpdate(
            {
                email: "admin@campus2industry.com",
            },
            {
                name: "Admin",
                email: "admin@campus2industry.com",
                password: hashedPassword,
                role: "admin",
                isVerified: true,
                isActive: true,
                isProfileCompleted: true,
            },
            {
                new: true,
                upsert: true,
            }
        );

        console.log("=================================");
        console.log("ADMIN CREATED / UPDATED");
        console.log("=================================");
        console.log("Email:", admin.email);
        console.log("Password: Admin@123");
        console.log("Role:", admin.role);
        console.log("=================================");

        process.exit(0);

    } catch (error) {
        console.error("Failed to create admin:", error.message);
        process.exit(1);
    }
};

createAdmin();