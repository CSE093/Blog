import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
  const imageUrl = blog.image ? `http://localhost:5000${blog.image}` : "";

  return (
    <article className="blog-card">
      {imageUrl && <img src={imageUrl} alt={blog.title} />}
      <div className="blog-card-body">
        <span className="pill">{blog.category?.name || "Uncategorized"}</span>
        <h3>{blog.title}</h3>
        <p>{blog.content.slice(0, 130)}{blog.content.length > 130 ? "..." : ""}</p>
        <div className="blog-meta">By {blog.author?.name || "Author"}</div>
        <Link className="button small" to={`/blogs/${blog._id}`}>Read More</Link>
      </div>
    </article>
  );
};

export default BlogCard;
