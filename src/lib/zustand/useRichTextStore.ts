import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Descendant } from "slate";
import { fontSize } from "@/features/rich-text-editor/helper";
import { nanoid } from "nanoid";

type RichTextEditorState = {
  value: Descendant[];
  toolbarPosition: "top" | "bottom" | null | undefined;
  setValue: (value: Descendant[]) => void;
  setToolbarPosition: (value: "top" | "bottom" | null | undefined) => void;
  resetValue: () => void;
};

export const initialValue: Descendant[] = [
  {
    type: "paragraph",
    id: nanoid(),
    children: [{ text: "write something...", fontSize: fontSize[1].value }],
    align: "left",
    indent: 0,
  },
];

export const useRichTextStore = create<RichTextEditorState>()(
  persist(
    (set) => ({
      value: initialValue,
      toolbarPosition: "top",
      setValue: (newValue: Descendant[]) => set({ value: newValue }),
      setToolbarPosition: (value) => set(() => ({ toolbarPosition: value })),
      resetValue: () =>
        set(() => ({
          value: initialValue,
        })),
    }),

    {
      name: "rich-text-editor-storage",
    }
  )
);
