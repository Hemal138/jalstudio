import { Navigate } from "react-router-dom";

const ProtectedAdminRoute = ({ children }) => {
  const isAuth = localStorage.getItem("adminAuth");

  if (isAuth !== "true") {
    // ❌ login ન હોય તો Adminpanel જ form બતાવશે
    return <Navigate to="/Adminpanel" replace />;
  }

  return children;
};

export default ProtectedAdminRoute;
