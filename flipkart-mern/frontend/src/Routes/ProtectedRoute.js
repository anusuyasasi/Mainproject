// frontend/Routes/ProtectedRoute.jsx
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Navigate } from "react-router-dom";
import { loadUser } from "../actions/userAction";
import BackdropLoader from "../components/Layouts/BackdropLoader";

const ProtectedRoute = ({ children, isAdmin = false }) => {
  const dispatch = useDispatch();

  // Load user on first render if not already loaded
  const { loading, isAuthenticated, user } = useSelector((state) => state.user);

  useEffect(() => {
    if (!user) dispatch(loadUser()); // calls /api/v1/me and populates Redux
  }, [dispatch, user]);

  // Show loader while checking authentication
  if (loading) return <BackdropLoader />;

  // Not logged in → redirect to login
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  // Admin route check
  if (isAdmin && user.role !== "admin") return <Navigate to="/" replace />;

  // All checks passed → render children
  return children;
};

export default ProtectedRoute;