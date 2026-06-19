import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../API/AuthContext";

const Login = () => {
  const { login } = useAuth();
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
      const user = await login(form);
      navigate(user.role === "admin" ? "/admin/dashboard" : "/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-page">
      <form className="card form-card" onSubmit={handleSubmit}>
        <h2>User Login</h2>
        {error && <div className="alert error">{error}</div>}
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" />
        <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" />
        <button className="button" disabled={loading}>{loading ? "Signing in..." : "Login"}</button>
        <p>Need an account? <Link to="/register">Register</Link></p>
        <p><Link to="/admin/login">Admin login</Link></p>
      </form>
    </section>
  );
};

export default Login;
