import { Navigate } from "react-router-dom";
import useAuth from "../../hooks/Auth/useAuth";

const TechnicianRoute = ({ children }) => {
    const { currentUser, isLoading } = useAuth();

    if (isLoading) return null;

    if (!currentUser || currentUser.role !== "TECHNICIAN") {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default TechnicianRoute;