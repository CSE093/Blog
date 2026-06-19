import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../API/api";
import Sidebar from "../../Components/Sidebar";

const EditBlog = ({ adminMode = false }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", category: "", image: null });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [blogResult, categoryResult] = await Promise.all([
          API.get(`/blogs/${id}`),
          API.get("/categories")
        ]);
        const blog = blogResult.data;
        setForm({
          title: blog.title,
          content: blog.content,
          category: blog.category?._id || "",
          image: null
        });
        setCategories(categoryResult.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load blog");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const blogData = new FormData();
    blogData.append("title", form.title);
    blogData.append("content", form.content);
    blogData.append("category", form.category);
    if (form.image) {
      blogData.append("image", form.image);
    }

    try {
      await API.put(`/blogs/${id}`, blogData);
      navigate(adminMode ? "/admin/blogs" : "/my-blogs");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update blog");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role={adminMode ? "admin" : "user"} />
      <section className="dashboard-content">
        {loading ? <div className="loading">Loading...</div> : (
          <form className="card wide-form" onSubmit={handleSubmit}>
            <h1>Edit Blog</h1>
            {error && <div className="alert error">{error}</div>}
            <input name="title" value={form.title} onChange={handleChange} placeholder="Title" />
            <select name="category" value={form.category} onChange={handleChange}>
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category._id} value={category._id}>{category.name}</option>
              ))}
            </select>
            <textarea name="content" value={form.content} onChange={handleChange} rows="8" />
            <input name="image" type="file" accept="image/*" onChange={handleChange} />
            <button className="button">Update Blog</button>
          </form>
        )}
      </section>
    </div>
  );
};

export default EditBlog;
