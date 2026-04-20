import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AlarmStoreState {
  needRefresh: boolean;
  setNeedRefresh: (v: boolean) => void;
}

// --- 如果你不需要持久化，把 persist 包裹删除即可 ---
export const useAlarmStore = create<AlarmStoreState>()(
  persist(
    (set) => ({
      needRefresh: false,
      setNeedRefresh: (v) => set({ needRefresh: v }),
    }),
    {
      name: "alarm-store", // localStorage key
    }
  )
);
