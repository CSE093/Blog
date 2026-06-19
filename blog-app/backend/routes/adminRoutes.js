const express = require("express");
const { deleteUser, getAllBlogs, getStats, getUsers } = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(protect, allowRoles("admin"));
router.get("/stats", getStats);
router.get("/users", getUsers);
router.delete("/users/:id", deleteUser);
router.get("/blogs", getAllBlogs);

module.exports = router;
