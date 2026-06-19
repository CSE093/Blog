import { useEffect, useState } from "react";
import API from "../../API/api";
import Sidebar from "../../Components/Sidebar";

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalBlogs: 0, totalCategories: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await API.get("/admin/stats");
        setStats(data);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar role="admin" />
      <section className="dashboard-content">
        <h1>Admin Dashboard</h1>
        <div className="stats-grid">
          <div className="card stat-card"><span>Total Users</span><strong>{loading ? "..." : stats.totalUsers}</strong></div>
          <div className="card stat-card"><span>Total Blogs</span><strong>{loading ? "..." : stats.totalBlogs}</strong></div>
          <div className="card stat-card"><span>Total Categories</span><strong>{loading ? "..." : stats.totalCategories}</strong></div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
