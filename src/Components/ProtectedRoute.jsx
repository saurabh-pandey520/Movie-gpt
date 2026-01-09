import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../utils/Auth";

const ProtectedRoute = ({ children }) => {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
