import { initialValue } from "@/features/rich-text-editor/helper";
import { apiCallBe } from "@/lib/axios/config";
import { useArticleStore } from "@/lib/zustand/useArticleStore";
import { useSaveButtonStore } from "@/lib/zustand/useSaveButtonStore";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect } from "react";

export const useGetArticle = () => {
  const setIsLoadingSave = useSaveButtonStore((state) => state.setLoadingSave);
  const setIsSaved = useSaveButtonStore((state) => state.setSaved);
  const setIsFailed = useSaveButtonStore((state) => state.setFailed);
  const searchParams = useSearchParams();

  const setArticle = useArticleStore((state) => state.setArticle);

  const fetchArticle = useCallback(async () => {
    try {
      setIsLoadingSave(true);
      setIsSaved(false);
      setIsFailed(false);
      const id = searchParams.get("id");
      const { data } = await apiCallBe.get(`/article/me?id=${id}`);
      const a = data.result.data;

      setArticle({
        ...a,
        content: a.content ?? initialValue,
      });
      setIsSaved(true);
      console.log(a);
    } catch (err) {
      console.log(err);
      setIsSaved(false);
      setIsFailed(true);
    } finally {
      setIsLoadingSave(false);
    }
  }, [searchParams, setIsFailed, setIsLoadingSave, setIsSaved, setArticle]);

  useEffect(() => {
    const callApi = () => {
      fetchArticle();
    };
    callApi();
  }, [fetchArticle]);

  return {
    fetchArticle,
  };
};
