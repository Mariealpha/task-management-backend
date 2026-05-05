const express = require("express");
const router = express.Router();
const { registerUser,loginUser,logoutUser } = require("../controllers/authController");
const { getUserProfile } = require("../controllers/authController");
const { updateUserProfile } = require("../controllers/authController");
const { changePassword } = require("../controllers/authController");


const authMiddleware = require("../middleware/authmiddleware");

router.post("/register", registerUser);

router.post("/login", loginUser);

router.post("/logout", authMiddleware, logoutUser);
router.get("/profile", authMiddleware, getUserProfile);

router.put("/profile", authMiddleware, updateUserProfile);
router.put("/change-password", authMiddleware, changePassword);

module.exports = router;

