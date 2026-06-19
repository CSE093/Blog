import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../API/api";

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await API.get(`/blogs/${id}`);
        setBlog(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load blog");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return <div className="container alert error">{error}</div>;
  }

  return (
    <article className="container blog-details">
      {blog.image && <img src={`http://localhost:5000${blog.image}`} alt={blog.title} />}
      <div className="card">
        <span className="pill">{blog.category?.name}</span>
        <h1>{blog.title}</h1>
        <p className="blog-meta">By {blog.author?.name} on {new Date(blog.createdAt).toLocaleDateString()}</p>
        <p className="content-text">{blog.content}</p>
      </div>
    </article>
  );
};

export default BlogDetails;
