import { Navigate } from "react-router-dom";
import useAuth from "../context/useAuth";
import Spinner from "./Spinner";

// Logged-in users don't need to see login/register pages
const GuestRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Spinner />;
  return user ? <Navigate to="/dashboard" replace /> : children;
};

export default GuestRoute;
