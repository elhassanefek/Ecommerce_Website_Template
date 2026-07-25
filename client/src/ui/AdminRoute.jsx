import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function AdminRoute({ children }) {
  const { user, isGuest } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || isGuest || user.role !== "admin") {
      navigate("/login", { replace: true });
    }
  }, [user, isGuest, navigate]);

  if (!user || isGuest || user.role !== "admin") return null;

  return children;
}

export default AdminRoute;
