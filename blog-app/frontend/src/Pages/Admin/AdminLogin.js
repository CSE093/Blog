import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../API/AuthContext";

const AdminLogin = () => {
  const { adminLogin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setLoading(true);
      await adminLogin(form);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Admin login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-page">
      <form className="card form-card" onSubmit={handleSubmit}>
        <h2>Admin Login</h2>
        {error && <div className="alert error">{error}</div>}
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Admin email" />
        <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" />
        <button className="button" disabled={loading}>{loading ? "Signing in..." : "Login as Admin"}</button>
        <p><Link to="/login">User login</Link></p>
      </form>
    </section>
  );
};

export default AdminLogin;
