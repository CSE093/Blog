import { useAuth } from "../../API/AuthContext";
import Sidebar from "../../Components/Sidebar";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-layout">
      <Sidebar role="user" />
      <section className="dashboard-content">
        <h1>Profile</h1>
        <div className="card details-card">
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
        </div>
      </section>
    </div>
  );
};

export default Profile;
