import { useQuery } from "@tanstack/react-query";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { getMe } from "../../services/authService";
import { loginSuccess, logout } from "../auth/authSlice";

export function useUser() {
  const dispatch = useDispatch();
  const { user, isGuest, loading, token } = useSelector((state) => state.auth);

  const { data: fetchedUser, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: getMe,
    enabled: !!token,
    retry: false,
    onSuccess: (userData) => {
      dispatch(loginSuccess({ user: userData, token }));
    },
    onError: () => {
      localStorage.removeItem("userToken");
      dispatch(logout());
    },
  });

  useEffect(() => {
    const storedToken = localStorage.getItem("userToken");
    if (storedToken && !token) {
      dispatch(loginSuccess({ user: null, token: storedToken }));
    }
  }, [dispatch, token]);

  return { user: fetchedUser || user, isGuest, isLoading: isLoading || loading };
}
