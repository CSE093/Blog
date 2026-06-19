import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../API/api";
import SearchBar from "../../Components/SearchBar";
import Sidebar from "../../Components/Sidebar";

const MyBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/blogs/my", { params: { search } });
      setBlogs(data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [search]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this blog?")) {
      return;
    }

    try {
      await API.delete(`/blogs/${id}`);
      setMessage("Blog deleted successfully");
      setError("");
      fetchBlogs();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete blog");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <section className="dashboard-content">
        <div className="section-heading">
          <h1>My Blogs</h1>
          <Link className="button small" to="/create-blog">Create</Link>
        </div>
        <SearchBar value={search} onChange={setSearch} placeholder="Search my blogs" />
        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}
        {loading ? <div className="loading">Loading...</div> : (
          <div className="card table-card">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {blogs.map((blog) => (
                  <tr key={blog._id}>
                    <td>{blog.title}</td>
                    <td>{blog.category?.name}</td>
                    <td className="actions">
                      <Link className="button small ghost" to={`/blogs/${blog._id}`}>View</Link>
                      <Link className="button small" to={`/edit-blog/${blog._id}`}>Edit</Link>
                      <button className="button small danger" onClick={() => handleDelete(blog._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!blogs.length && <div className="empty">No blogs found.</div>}
          </div>
        )}
      </section>
    </div>
  );
};

export default MyBlogs;
