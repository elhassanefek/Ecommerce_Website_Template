import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signup as signupService } from "../../../services/authService";
import { useDispatch } from "react-redux";
import { loginSuccess, loginFailure } from "../../auth/authSlice";
import { useNavigate } from "react-router-dom";

export function useSignup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: signup, isLoading: isSigningUp } = useMutation({
    mutationFn: signupService,
    onSuccess: ({ token, user }) => {
      localStorage.setItem("userToken", token);
      dispatch(loginSuccess({ user, token }));
      queryClient.invalidateQueries();
      navigate("/", { replace: true });
    },
    onError: (err) => {
      dispatch(loginFailure(err.message || "Signup failed"));
    },
  });

  return { signup, isSigningUp };
}
