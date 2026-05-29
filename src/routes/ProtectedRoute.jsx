import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { authContext } from "../components/context/AuthContext";

const ProtectedRoute = () => {
  const { user, loading } = useContext(authContext);

  if (loading) {
    return null; 
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
