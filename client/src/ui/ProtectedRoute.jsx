import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function ProtectedRoute({ children }) {
  const { user, isGuest } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || isGuest) {
      navigate("/login", { replace: true });
    }
  }, [user, isGuest, navigate]);

  if (!user || isGuest) return null;

  return children;
}

export default ProtectedRoute;
