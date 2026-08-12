const clientService = require("../services/clientService");

// =====================================================
// CREATE CLIENT PROFILE
// =====================================================

const createClientProfile = async (req, res) => {
  try {
    const client =
      await clientService.createClientProfile(
        req.user.id,
        req.body
      );

    res.status(201).json({
      success: true,
      message: "Client profile created successfully",
      data: client,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// GET MY CLIENT PROFILE
// =====================================================

const getMyClientProfile = async (req, res) => {
  try {
    const client =
      await clientService.getClientProfile(
        req.user.id
      );

    res.status(200).json({
      success: true,
      data: client,
    });

  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// UPDATE MY CLIENT PROFILE
// =====================================================

const updateClientProfile = async (req, res) => {
  try {
    const client =
      await clientService.updateClientProfile(
        req.user.id,
        req.body
      );

    res.status(200).json({
      success: true,
      message: "Client profile updated successfully",
      data: client,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// GET CLIENT BY ID
// =====================================================

const getClientById = async (req, res) => {
  try {
    const client =
      await clientService.getClientById(
        req.params.id
      );

    res.status(200).json({
      success: true,
      data: client,
    });

  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};


// =====================================================
// EXPORT
// =====================================================

module.exports = {
  createClientProfile,
  getMyClientProfile,
  updateClientProfile,
  getClientById,
};