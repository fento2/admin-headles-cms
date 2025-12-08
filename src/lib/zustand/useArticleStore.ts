import { create } from "zustand";
import type { ArticleType } from "@/features/articles/type";

type ArticleStore = {
  article: ArticleType | null;
  setArticle: (article: ArticleType | null) => void;
  resetArticle: () => void;
};

export const useArticleStore = create<ArticleStore>((set) => ({
  article: null,

  setArticle: (article) => set({ article }),

  resetArticle: () => set({ article: null }),
}));
