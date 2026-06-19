const express = require("express");
const {
  createBlog,
  deleteBlog,
  getBlogById,
  getMyBlogCount,
  getMyBlogs,
  getPublicBlogs,
  updateBlog
} = require("../controllers/blogController");
const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.get("/", getPublicBlogs);
router.get("/my", protect, allowRoles("user"), getMyBlogs);
router.get("/my/count", protect, allowRoles("user"), getMyBlogCount);
router.get("/:id", getBlogById);
router.post("/", protect, allowRoles("user"), upload.single("image"), createBlog);
router.put("/:id", protect, upload.single("image"), updateBlog);
router.delete("/:id", protect, deleteBlog);

module.exports = router;
