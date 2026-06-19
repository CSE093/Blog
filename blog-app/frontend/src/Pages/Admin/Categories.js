import { useEffect, useState } from "react";
import API from "../../API/api";
import Sidebar from "../../Components/Sidebar";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchCategories = async () => {
    try {
      const { data } = await API.get("/categories");
      setCategories(data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load categories");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAdd = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!name.trim()) {
      return setError("Category name is required");
    }

    try {
      await API.post("/categories", { name });
      setName("");
      setMessage("Category added");
      fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add category");
    }
  };

  const handleUpdate = async (id) => {
    if (!editingName.trim()) {
      return setError("Category name is required");
    }

    try {
      await API.put(`/categories/${id}`, { name: editingName });
      setEditingId(null);
      setEditingName("");
      setMessage("Category updated");
      setError("");
      fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update category");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category?")) {
      return;
    }

    try {
      await API.delete(`/categories/${id}`);
      setMessage("Category deleted");
      setError("");
      fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete category");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <section className="dashboard-content">
        <h1>Categories</h1>
        <form className="card inline-form" onSubmit={handleAdd}>
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="New category name" />
          <button className="button">Add Category</button>
        </form>
        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}
        <div className="card table-card">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category._id}>
                  <td>
                    {editingId === category._id ? (
                      <input value={editingName} onChange={(event) => setEditingName(event.target.value)} />
                    ) : (
                      category.name
                    )}
                  </td>
                  <td className="actions">
                    {editingId === category._id ? (
                      <button className="button small" onClick={() => handleUpdate(category._id)}>Save</button>
                    ) : (
                      <button className="button small ghost" onClick={() => {
                        setEditingId(category._id);
                        setEditingName(category.name);
                      }}>Edit</button>
                    )}
                    <button className="button small danger" onClick={() => handleDelete(category._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!categories.length && <div className="empty">No categories found.</div>}
        </div>
      </section>
    </div>
  );
};

export default Categories;
