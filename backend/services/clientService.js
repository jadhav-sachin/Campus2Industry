const Client = require("../models/clientModel");
const User = require("../models/userModel");

// =====================================================
// GET MY CLIENT PROFILE
// =====================================================

const getClientProfile = async (userId) => {
  const client = await Client.findOne({
    user: userId,
  }).populate(
    "user",
    "name email role isVerified isActive"
  );

  if (!client) {
    throw new Error("Client profile not found");
  }

  return client;
};


// =====================================================
// CREATE CLIENT PROFILE
// =====================================================

const createClientProfile = async (
  userId,
  clientData
) => {

  // -------------------------------------------------
  // Check whether profile already exists
  // -------------------------------------------------

  const existingClient = await Client.findOne({
    user: userId,
  });

  if (existingClient) {
    throw new Error(
      "Client profile already exists"
    );
  }

  // -------------------------------------------------
  // Create client profile
  // -------------------------------------------------

  const client = await Client.create({
    user: userId,

    clientType:
      clientData.clientType ||
      "individual",

    companyName:
      clientData.companyName || "",

    industry:
      clientData.industry || "",

    description:
      clientData.description || "",

    location:
      clientData.location || "",

    // =================================================
    // CONTACT INFORMATION
    // =================================================

    phone:
      clientData.phone || "",

    website:
      clientData.website || "",

    companySize:
      clientData.companySize || "",

    foundedYear:
      clientData.foundedYear || null,

    logo:
      clientData.logo || "",

    socialLinks:
      clientData.socialLinks || {
        linkedin: "",
        facebook: "",
        twitter: "",
        instagram: "",
      },
  });

  // -------------------------------------------------
  // Return populated profile
  // -------------------------------------------------

  return await client.populate(
    "user",
    "name email role isVerified isActive"
  );
};


// =====================================================
// UPDATE MY CLIENT PROFILE
// =====================================================

const updateClientProfile = async (
  userId,
  clientData
) => {

  // -------------------------------------------------
  // Find Client
  // -------------------------------------------------

  const client = await Client.findOne({
    user: userId,
  });

  if (!client) {
    throw new Error(
      "Client profile not found"
    );
  }

  // -------------------------------------------------
  // Find User
  // -------------------------------------------------

  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  // =================================================
  // UPDATE USER INFORMATION
  // =================================================

  if (clientData.name !== undefined) {
    user.name = clientData.name;
  }

  if (clientData.email !== undefined) {

    const existingUser =
      await User.findOne({
        email: clientData.email,
        _id: { $ne: userId },
      });

    if (existingUser) {
      throw new Error(
        "Email is already registered with another account"
      );
    }

    user.email = clientData.email;
  }

  await user.save();

  // =================================================
  // UPDATE CLIENT INFORMATION
  // =================================================

  const clientFields = [
    "clientType",
    "companyName",
    "industry",
    "description",
    "location",

    // =================================================
    // CONTACT INFORMATION
    // =================================================

    "phone",

    "website",
    "companySize",
    "foundedYear",
    "logo",
  ];

  clientFields.forEach((field) => {

    if (clientData[field] !== undefined) {
      client[field] = clientData[field];
    }

  });

  // -------------------------------------------------
  // Update social links separately
  // -------------------------------------------------

  if (clientData.socialLinks !== undefined) {

    client.socialLinks = {
      ...client.socialLinks.toObject(),
      ...clientData.socialLinks,
    };

  }

  await client.save();

  // =================================================
  // RETURN UPDATED PROFILE
  // =================================================

  return await Client.findById(
    client._id
  ).populate(
    "user",
    "name email role isVerified isActive"
  );
};


// =====================================================
// GET CLIENT BY ID
// =====================================================
const getClientById = async (userId) => {
  const client =
    await Client.findOne({
      user: userId,
    }).populate(
      "user",
      "name email role isVerified isActive"
    );

  if (!client) {
    throw new Error("Client not found");
  }

  return client;
};

// =====================================================
// EXPORT
// =====================================================

module.exports = {
  getClientProfile,
  createClientProfile,
  updateClientProfile,
  getClientById,
};