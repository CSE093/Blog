const express = require("express");
const { adminLogin, login, profile, register } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/admin/login", adminLogin);
router.get("/profile", protect, profile);

module.exports = router;
