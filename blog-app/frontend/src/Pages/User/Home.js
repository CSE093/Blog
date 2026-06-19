import { useEffect, useState } from "react";
import API from "../../API/api";
import BlogCard from "../../Components/BlogCard";
import SearchBar from "../../Components/SearchBar";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const { data } = await API.get("/blogs", { params: { search } });
        setBlogs(data);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load blogs");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [search]);

  return (
    <section className="container">
      <div className="hero">
        <div>
          <h1>Simple MERN Blog</h1>
          <p>Read, write, manage and search blog posts with role based dashboards.</p>
        </div>
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Search blogs by title" />
      {error && <div className="alert error">{error}</div>}
      {loading ? (
        <div className="loading">Loading blogs...</div>
      ) : (
        <div className="blog-grid">
          {blogs.map((blog) => <BlogCard key={blog._id} blog={blog} />)}
          {!blogs.length && <div className="empty">No blogs found.</div>}
        </div>
      )}
    </section>
  );
};

export default Home;
