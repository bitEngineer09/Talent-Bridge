import { Navigate } from "react-router-dom";
import useAuth from "../../hooks/Auth/useAuth";

const ProtectedRoute = ({ children }) => {
  const { currentUser, isLoading } = useAuth();

  if (isLoading) return <p>Loading...</p>;

  if (!currentUser) {
    return <Navigate to="/auth" replace />;
  }

  return children;
};

export default ProtectedRoute;