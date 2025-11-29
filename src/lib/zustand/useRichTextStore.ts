import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Descendant } from "slate";

type RichTextEditorState = {
  value: Descendant[];
  setValue: (value: Descendant[]) => void;
};

export const useRichTextStore = create<RichTextEditorState>()(
  persist(
    (set) => ({
      value: [
        {
          type: "paragraph",
          children: [{ text: "write something..." }],
          align: "left",
        },
      ],
      setValue: (newValue: Descendant[]) => set({ value: newValue }),
    }),
    {
      name: "rich-text-editor-storage",
    }
  )
);
