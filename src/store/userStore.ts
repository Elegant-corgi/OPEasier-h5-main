import { create } from "zustand";
import { persist } from "zustand/middleware";

// 定义用户信息类型
export interface UserInfo {
  id?: string;
  name?: string;
  avatar?: string;
  token?: string;
}

// Zustand 全局状态
interface UserState {
  user: API.User | null;
  setUser: (user: API.User) => void;
  clearUser: () => void;
}

// 创建 store

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),
    }),
    {
      name: "user-storage", // localStorage 键名
    }
  )
);
