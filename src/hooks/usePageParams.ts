import { useLocation } from "react-router-dom";

export function usePageParams<T = any>() {
  const location = useLocation();
  const state = location.state as T;
  const search = new URLSearchParams(location.search);
  const params: Record<string, string | null> = {};
  search.forEach((value, key) => {
    params[key] = value;
  });
  return { ...params, ...state };
}
