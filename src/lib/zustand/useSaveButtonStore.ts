import { create } from "zustand";

type SaveButtonState = {
  isLoadingSave: boolean;
  isSaved: boolean;
  isFailed: boolean;
  setLoadingSave: (loading: boolean) => void;
  setSaved: (saved: boolean) => void;
  setFailed: (failed: boolean) => void;
};

export const useSaveButtonStore = create<SaveButtonState>()((set) => ({
  isLoadingSave: false,
  isSaved: false,
  isFailed: false,
  setLoadingSave: (loading) => set({ isLoadingSave: loading }),
  setSaved: (saved) => set({ isSaved: saved }),
  setFailed: (failed) => set({ isFailed: failed }),
}));
