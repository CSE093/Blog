import { useEffect, useState } from "react";
import API from "../../API/api";
import SearchBar from "../../Components/SearchBar";
import Sidebar from "../../Components/Sidebar";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/admin/users", { params: { search } });
      setUsers(data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user and all of their blogs?")) {
      return;
    }

    try {
      await API.delete(`/admin/users/${id}`);
      setMessage("User deleted successfully");
      setError("");
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete user");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <section className="dashboard-content">
        <h1>Users</h1>
        <SearchBar value={search} onChange={setSearch} placeholder="Search users by name or email" />
        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error}</div>}
        {loading ? <div className="loading">Loading...</div> : (
          <div className="card table-card">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td><button className="button small danger" onClick={() => handleDelete(user._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!users.length && <div className="empty">No users found.</div>}
          </div>
        )}
      </section>
    </div>
  );
};

export default Users;
