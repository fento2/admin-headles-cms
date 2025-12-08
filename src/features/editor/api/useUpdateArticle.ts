import { ArticleType } from "@/features/articles/type";
import { apiCallBe } from "@/lib/axios/config";
import { useArticleStore } from "@/lib/zustand/useArticleStore";
import { useSaveButtonStore } from "@/lib/zustand/useSaveButtonStore";
import { debounce } from "lodash";
import { useCallback, useEffect, useMemo } from "react";

type UseUpdateArticle = {
  fetchArticle: () => Promise<void>;
};
export const useUpdateArticle = ({ fetchArticle }: UseUpdateArticle) => {
  const setIsLoadingSave = useSaveButtonStore((state) => state.setLoadingSave);
  const setIsSaved = useSaveButtonStore((state) => state.setSaved);
  const setIsFailed = useSaveButtonStore((state) => state.setFailed);
  const article = useArticleStore((state) => state.article);
  const setArticle = useArticleStore((state) => state.setArticle);

  const saveArticle = useCallback(
    async (updated: ArticleType) => {
      if (!updated.categoryId) return;
      try {
        setIsLoadingSave(true);
        setIsSaved(false);
        setIsFailed(false);

        const { data } = await apiCallBe.patch(`/article?id=${updated.id}`, {
          title: updated.title,
          categoryId: updated.categoryId,
          content: updated.content,
          status: updated.status,
          language: updated.language,
          coverImage: updated.coverImage,
          alt: updated.alt,
        });
        fetchArticle();
        setIsSaved(true);
        console.log("saved", data);
      } catch (err) {
        setIsSaved(false);
        setIsFailed(true);
        console.log("Save failed:", err);
      } finally {
        setIsLoadingSave(false);
      }
    },
    [setIsFailed, setIsLoadingSave, setIsSaved, fetchArticle]
  );

  const debouncedSave = useMemo(
    () => debounce(saveArticle, 1500),
    [saveArticle]
  );

  useEffect(() => {
    return () => debouncedSave.cancel();
  }, [debouncedSave]);

  const updateArticle = useCallback(
    (changes: Partial<ArticleType>) => {
      const prev = article;

      if (!prev) return;

      const updated = { ...prev, ...changes };

      setArticle(updated);
      debouncedSave(updated);
    },
    [debouncedSave, setArticle, article]
  );

  return {
    updateArticle,
  };
};
