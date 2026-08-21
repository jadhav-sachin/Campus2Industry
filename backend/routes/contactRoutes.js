const express = require("express");

const {
  addContact,
  getContacts,
  deleteContact,
} = require("../controllers/contactController");

const router = express.Router();

// User submits contact form
router.post("/addContact", addContact);

// Admin fetches all contact requests
router.get("/getContacts", getContacts);

// Admin deletes a contact request
router.delete("/deleteContact/:id", deleteContact);

module.exports = router;