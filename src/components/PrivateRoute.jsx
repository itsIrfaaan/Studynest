import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../context/useAuth";
import Spinner from "./Spinner";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner />;
  if (user) return children;
  // Remember where the user wanted to go
  return <Navigate to="/login" state={{ from: location.pathname }} replace />;
};

export default PrivateRoute;
