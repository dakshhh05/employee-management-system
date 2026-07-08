import { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthContext";


const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const authData = useContext(AuthContext);

  useEffect(() => {
    if (!authData.employees.length && !authData.admin.length) return;

    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!loggedInUser) {
      setLoading(false);
      return;
    }

    setUser(loggedInUser.role);

    if (loggedInUser.role === "employee") {
      const employee = authData.employees.find(
        (emp) => emp.email === loggedInUser.email,
      );

      setLoggedInUserData(employee);
    }

    if (loggedInUser.role === "admin") {
      setLoggedInUserData(authData.admin[0]);
    }

    setLoading(false);
  }, [authData]);
  const handleLogin = (email, password) => {
    if (!authData) return;

    const admin = authData.admin.find(
      (adm) => adm.email === email && adm.password === password,
    );

    if (admin) {
      setUser("admin");
      setLoggedInUserData(admin);
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
      return;
    }

    const employee = authData.employees.find(
      (emp) => emp.email === email && emp.password === password,
    );

    if (employee) {
      setLoggedInUserData(employee);
      setUser("employee");
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          role: "employee",
          email: employee.email,
        }),
      );
      return;
    }
    alert("Invalid Email or Password");
  };

  const handleLogout = () => {
    setUser(null);
    setLoggedInUserData(null);
    localStorage.removeItem("loggedInUser");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 text-2xl transition-colors duration-300">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300">
      {!user && <Login handleLogin={handleLogin} />}
      {user === "admin" && (
        <AdminDashboard onLogout={handleLogout} data={loggedInUserData} />
      )}
      {user === "employee" && loggedInUserData && (
        <EmployeeDashboard data={loggedInUserData} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default App;
