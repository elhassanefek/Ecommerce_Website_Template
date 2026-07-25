import { useSelector } from "react-redux";

export function useUser() {
  const { user, isGuest, loading } = useSelector((state) => state.auth);
  return { user, isGuest, isLoading: loading };
}
