const express = require("express");

const validate = require("../middlewares/validateMiddleware.js");

const {
    registerSchema,
    loginSchema,
} = require("../validations/authValidation.js");

const {
    register,
    login,
    selectRole,
} = require("../controllers/authController.js");

const {
    protect,
} = require("../middlewares/authMiddleware.js");

const router = express.Router();


router.post(
    "/register",
    validate(registerSchema),
    register
);


router.post(
    "/login",
    validate(loginSchema),
    login
);


router.put(
    "/role",
    protect,
    selectRole
);


router.get(
    "/me",
    protect,
    (req, res) => {

        res.json({
            success: true,
            user: req.user,
        });

    }
);


module.exports = router;    