const authService = require("../services/authServices.js");
const asyncHandler = require("../utils/asyncHandler.js");


// ==========================================
// REGISTER
// ==========================================

const register = asyncHandler(async (req, res) => {

  const user = await authService.register(req.body);

  user.password = undefined;

  res.status(201).json({
    success: true,
    message: "User registered successfully!",
    data: user,
  });

});


// ==========================================
// LOGIN
// ==========================================

const login = asyncHandler(async (req, res) => {

  const data = await authService.login(req.body);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data,
  });

});


// ==========================================
// SELECT ROLE
// ==========================================

const selectRole = asyncHandler(async (req, res) => {

  const data = await authService.selectRole(
    req.user._id,
    req.body.role
  );

  res.status(200).json({
    success: true,
    message: "Role selected successfully",
    data,
  });

});


module.exports = {
  register,
  login,
  selectRole,
};