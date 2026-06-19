import { useEffect, useState } from "react";
import API from "../../API/api";
import { useAuth } from "../../API/AuthContext";
import Sidebar from "../../Components/Sidebar";

const Dashboard = () => {
  const { user } = useAuth();
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const { data } = await API.get("/blogs/my/count");
        setCount(data.count);
      } finally {
        setLoading(false);
      }
    };

    fetchCount();
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <section className="dashboard-content">
        <h1>Welcome, {user?.name}</h1>
        <div className="stats-grid">
          <div className="card stat-card">
            <span>Total Blogs Created</span>
            <strong>{loading ? "..." : count}</strong>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
