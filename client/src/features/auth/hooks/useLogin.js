import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login as loginService } from "../../../services/authService";
import { useDispatch } from "react-redux";
import { loginSuccess, loginFailure } from "../../auth/authSlice";
import { useNavigate } from "react-router-dom";

export function useLogin() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: login, isLoading: isLoggingIn } = useMutation({
    mutationFn: loginService,
    onSuccess: ({ token, user }) => {
      localStorage.setItem("userToken", token);
      dispatch(loginSuccess({ user, token }));
      queryClient.invalidateQueries();
      navigate("/", { replace: true });
    },
    onError: (err) => {
      dispatch(loginFailure(err.message || "Login failed"));
    },
  });

  return { login, isLoggingIn };
}
