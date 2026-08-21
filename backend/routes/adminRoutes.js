const express = require("express");

const router = express.Router();

const {
    protect,
    authorize,
} = require("../middlewares/authMiddleware");

const {
    getDashboardStats,
    getAllUsers,
    updateUser,
    deleteUser,
    getAllProjects,
} = require("../controllers/adminController");

router.get(
    "/dashboard",
    protect,
    authorize("admin"),
    getDashboardStats
);

router.get(
    "/users",
    protect,
    authorize("admin"),
    getAllUsers
);
router.get(
    "/projects",
    protect,
    authorize("admin"),
    getAllProjects
);
router.put(
    "/users/:id",
    protect,
    authorize("admin"),
    updateUser
);

router.delete(
    "/users/:id",
    protect,
    authorize("admin"),
    deleteUser
);



module.exports = router;