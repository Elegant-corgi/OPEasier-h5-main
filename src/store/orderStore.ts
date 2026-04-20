import { create } from "zustand";
import { persist } from "zustand/middleware";

interface OrderStoreState {
  needRefresh: boolean;
  setNeedRefresh: (v: boolean) => void;
}

// --- 如果你不需要持久化，把 persist 包裹删除即可 ---
export const useOrderStore = create<OrderStoreState>()(
  persist(
    (set) => ({
      needRefresh: false,
      setNeedRefresh: (v) => set({ needRefresh: v }),
    }),
    {
      name: "order-store", // localStorage key
      // partialize: (state) => ({
      //   // 想持久化哪些字段就在这里写
      //   dataCenterId: state.dataCenterId,
      // }),
    }
  )
);
