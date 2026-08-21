const adminService = require("../services/adminService");
const asyncHandler = require("../utils/asyncHandler");

// ========================================
// DASHBOARD STATS
// ========================================

const getDashboardStats = asyncHandler(async (req, res) => {

    const stats =
        await adminService.getDashboardStats();

    res.status(200).json({
        success: true,
        message:
            "Admin dashboard statistics retrieved successfully",
        data: stats,
    });
});


// ========================================
// GET ALL USERS
// ========================================

const getAllUsers = asyncHandler(async (req, res) => {

    const users =
        await adminService.getAllUsers();

    res.status(200).json({
        success: true,
        message:
            "Users retrieved successfully",
        data: users,
    });
});


// ========================================
// UPDATE USER
// ========================================

const updateUser = asyncHandler(async (req, res) => {

    const updatedUser =
        await adminService.updateUser(
            req.params.id,
            req.body
        );

    res.status(200).json({
        success: true,
        message:
            "User updated successfully",
        data: updatedUser,
    });
});


// ========================================
// DELETE USER
// ========================================

const deleteUser = asyncHandler(async (req, res) => {

    const deletedUser =
        await adminService.deleteUser(
            req.params.id
        );

    res.status(200).json({
        success: true,
        message:
            "User deleted successfully",
        data: deletedUser,
    });
});


// ========================================
// GET ALL PROJECTS
// ========================================

const getAllProjects = asyncHandler(
    async (req, res) => {

        const data =
            await adminService.getAllProjects();

        res.status(200).json({
            success: true,
            message:
                "Projects retrieved successfully",
            data,
        });
    }
);


// ========================================
// EXPORT
// ========================================

module.exports = {
    getDashboardStats,
    getAllUsers,
    updateUser,
    deleteUser,
    getAllProjects
};