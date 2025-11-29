import { Navigate, Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar";

function Auth() {
  const token = localStorage.getItem("token");
  console.log(token);
  return token ? (
    <div className="d-flex">
      <Sidebar></Sidebar>
      <div className="w-100">
        <Outlet></Outlet>
      </div>
    </div>
  ) : (
    <Navigate to="/login" replace />
  );
}

export default Auth;
