import { create } from "zustand";
import { persist } from "zustand/middleware";

type ToolbarOptionType = "top" | "bottom";

type ToolbarStoreType = {
  position: ToolbarOptionType;
  setPosition: (position: ToolbarOptionType) => void;
};

export const useToolbar = create<ToolbarStoreType>()(
  persist(
    (set) => ({
      position: "top",
      setPosition: (position) => set({ position }),
    }),
    {
      name: "toolbar-position",
    }
  )
);
