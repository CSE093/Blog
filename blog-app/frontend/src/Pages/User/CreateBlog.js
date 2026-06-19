import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../API/api";
import Sidebar from "../../Components/Sidebar";

const CreateBlog = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", category: "", image: null });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    API.get("/categories")
      .then(({ data }) => setCategories(data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load categories"));
  }, []);

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!form.title || !form.content || !form.category) {
      return setError("Title, content and category are required");
    }

    const blogData = new FormData();
    blogData.append("title", form.title);
    blogData.append("content", form.content);
    blogData.append("category", form.category);
    if (form.image) {
      blogData.append("image", form.image);
    }

    try {
      setLoading(true);
      await API.post("/blogs", blogData);
      setMessage("Blog created successfully");
      setTimeout(() => navigate("/my-blogs"), 600);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create blog");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <section className="dashboard-content">
        <form className="card wide-form" onSubmit={handleSubmit}>
          <h1>Create Blog</h1>
          {message && <div className="alert success">{message}</div>}
          {error && <div className="alert error">{error}</div>}
          <input name="title" value={form.title} onChange={handleChange} placeholder="Title" />
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>{category.name}</option>
            ))}
          </select>
          <textarea name="content" value={form.content} onChange={handleChange} placeholder="Content" rows="8" />
          <input name="image" type="file" accept="image/*" onChange={handleChange} />
          <button className="button" disabled={loading}>{loading ? "Saving..." : "Create Blog"}</button>
        </form>
      </section>
    </div>
  );
};

export default CreateBlog;
