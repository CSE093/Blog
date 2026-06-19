const Blog = require("../models/Blog");
const Category = require("../models/Category");
const User = require("../models/User");

const getStats = async (req, res) => {
  try {
    const [totalUsers, totalBlogs, totalCategories] = await Promise.all([
      User.countDocuments({ role: "user" }),
      Blog.countDocuments(),
      Category.countDocuments()
    ]);

    res.json({ totalUsers, totalBlogs, totalCategories });
  } catch (error) {
    res.status(500).json({ message: "Failed to load stats", error: error.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const search = req.query.search || "";
    const users = await User.find({
      role: "user",
      $or: [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } }
      ]
    })
      .select("-password")
      .sort({ createdAt: -1 });

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users", error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user || user.role === "admin") {
      return res.status(404).json({ message: "User not found" });
    }

    await Blog.deleteMany({ author: user._id });
    await user.deleteOne();

    res.json({ message: "User and their blogs deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete user", error: error.message });
  }
};

const getAllBlogs = async (req, res) => {
  try {
    const search = req.query.search || "";
    const blogs = await Blog.find({ title: { $regex: search, $options: "i" } })
      .populate("author", "name email")
      .populate("category", "name")
      .sort({ createdAt: -1 });

    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blogs", error: error.message });
  }
};

module.exports = { getStats, getUsers, deleteUser, getAllBlogs };
