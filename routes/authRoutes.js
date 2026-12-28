const express = require("express");
const router = express.Router();
const {
  register,
  login,
  updateProfile,
} = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");

//user routes
router.post("/register", register);
router.post("/login", login);
router.put("/profile", authMiddleware, updateProfile); // requires and checks token at an update

module.exports = router;
