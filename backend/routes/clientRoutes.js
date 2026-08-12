const express = require("express");

const router = express.Router();

const {
  protect,
  authorize,
} = require("../middlewares/authMiddleware.js");

const validate = require("../middlewares/validateMiddleware.js");

const {
  createClientSchema,
  updateClientSchema,
} = require("../validations/clientValidation.js");

const {
  createClientProfile,
  getMyClientProfile,
  updateClientProfile,
  getClientById,
} = require("../controllers/clientController.js");


// =====================================================
// CREATE CLIENT PROFILE
// =====================================================

router.post(
  "/profile",
  protect,
  authorize("client"),
  validate(createClientSchema),
  createClientProfile
);


// =====================================================
// GET MY CLIENT PROFILE
// =====================================================

router.get(
  "/profile",
  protect,
  authorize("client"),
  getMyClientProfile
);


// =====================================================
// UPDATE MY CLIENT PROFILE
// =====================================================

router.put(
  "/profile",
  protect,
  authorize("client"),
  validate(updateClientSchema),
  updateClientProfile
);


// =====================================================
// GET CLIENT BY ID
// =====================================================

router.get(
  "/:id",
  protect,
  getClientById
);


module.exports = router;