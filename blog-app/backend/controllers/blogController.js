const Blog = require("../models/Blog");

const buildBlogQuery = (search) => {
  if (!search) {
    return {};
  }

  return { title: { $regex: search, $options: "i" } };
};

const getPublicBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find(buildBlogQuery(req.query.search))
      .populate("author", "name email")
      .populate("category", "name")
      .sort({ createdAt: -1 });

    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blogs", error: error.message });
  }
};

const getMyBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ author: req.user._id, ...buildBlogQuery(req.query.search) })
      .populate("category", "name")
      .sort({ createdAt: -1 });

    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch your blogs", error: error.message });
  }
};

const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate("author", "name email")
      .populate("category", "name");

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blog", error: error.message });
  }
};

const createBlog = async (req, res) => {
  try {
    const { title, content, category } = req.body;

    if (!title || !content || !category) {
      return res.status(400).json({ message: "Title, content and category are required" });
    }

    const blog = await Blog.create({
      title,
      content,
      category,
      image: req.file ? `/uploads/${req.file.filename}` : "",
      author: req.user._id
    });

    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: "Failed to create blog", error: error.message });
  }
};

const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    if (req.user.role !== "admin" && blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can edit only your own blogs" });
    }

    blog.title = req.body.title || blog.title;
    blog.content = req.body.content || blog.content;
    blog.category = req.body.category || blog.category;
    if (req.file) {
      blog.image = `/uploads/${req.file.filename}`;
    }

    const updatedBlog = await blog.save();
    res.json(updatedBlog);
  } catch (error) {
    res.status(500).json({ message: "Failed to update blog", error: error.message });
  }
};

const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    if (req.user.role !== "admin" && blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can delete only your own blogs" });
    }

    await blog.deleteOne();
    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete blog", error: error.message });
  }
};

const getMyBlogCount = async (req, res) => {
  try {
    const count = await Blog.countDocuments({ author: req.user._id });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: "Failed to count blogs", error: error.message });
  }
};

module.exports = {
  getPublicBlogs,
  getMyBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  getMyBlogCount
};
