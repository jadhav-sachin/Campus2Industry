const Contact = require("../Models/contactModel");

// ===============================
// ADD CONTACT REQUEST
// ===============================
const addContact = async (req, res) => {
  try {
    const { name, email, mobileNo, subject, message } = req.body;

    // Check required fields
    if (!name || !email || !mobileNo || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Create contact request
    const contact = new Contact({
      name,
      email,
      mobileNo,
      subject,
      message,
    });

    // Save to MongoDB
    const savedContact = await contact.save();

    return res.status(201).json({
      success: true,
      message: "Contact request submitted successfully",
      data: savedContact,
    });
  } catch (error) {
    console.error("Add Contact Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};


// ===============================
// GET ALL CONTACT REQUESTS
// ===============================
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: contacts,
    });
  } catch (error) {
    console.error("Get Contacts Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};


// ===============================
// DELETE CONTACT REQUEST
// ===============================
const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await Contact.findByIdAndDelete(id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact request not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Contact request deleted successfully",
    });
  } catch (error) {
    console.error("Delete Contact Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};


module.exports = {
  addContact,
  getContacts,
  deleteContact,
};