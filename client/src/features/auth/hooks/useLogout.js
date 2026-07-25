import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout as logoutService } from "../../../services/authService";
import { useDispatch } from "react-redux";
import { logout as logoutAction } from "../../auth/authSlice";
import { useNavigate } from "react-router-dom";

export function useLogout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: logout, isLoading: isLoggingOut } = useMutation({
    mutationFn: logoutService,
    onSettled: () => {
      localStorage.removeItem("userToken");
      dispatch(logoutAction());
      queryClient.clear();
      navigate("/", { replace: true });
    },
  });

  return { logout, isLoggingOut };
}
