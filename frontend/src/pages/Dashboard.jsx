import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <button onClick={() => navigate("/agents")}>
        Manage Agents
      </button>

      <br /><br />

      <button onClick={() => navigate("/upload")}>
        Upload CSV
      </button>

      <br /><br />

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
