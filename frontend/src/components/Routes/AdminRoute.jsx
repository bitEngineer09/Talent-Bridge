import { Navigate } from "react-router-dom";
import useAuth from "../../hooks/Auth/useAuth";

const AdminRoute = ({ children }) => {
  const { currentUser, isLoading } = useAuth();

  if (isLoading) return null; // loader optional

  // Agar login nahi ya admin nahi → home bhejo
  if (!currentUser || currentUser.role !== "ADMIN") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;