import { useState } from "react";
import Login from "./components/Login";
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";

function App() {
  const [role, setRole] = useState(null);

  const handleLogin = (username, password) => {
    if (username === "admin" && password === "admin123") {
      setRole("admin");
    } else if (username === "user" && password === "user123") {
      setRole("user");
    } else {
      alert("Invalid Credentials");
    }
  };

  const handleLogout = () => {
    setRole(null);
  };

  return (
    <>
      {!role && <Login onLogin={handleLogin} />}
      {role === "admin" && <AdminDashboard onLogout={handleLogout} />}
      {role === "user" && <UserDashboard onLogout={handleLogout} />}
    </>
  );
}

export default App;