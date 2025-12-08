import { useCallback, useEffect, useState } from "react";
import { ArticleStatus, ArticleType } from "../type";
import { useRouter, useSearchParams } from "next/navigation";
import { useInterceptor } from "@/lib/axios/interceptors";
import { apiCallBe } from "@/lib/axios/config";

export const useGetMyArticleList = () => {
  useInterceptor();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [categoryId, setCategoryId] = useState<number | null>(
    searchParams.get("categoryId")
      ? Number(searchParams.get("categoryId"))
      : null
  );
  const [status, setStatus] = useState<ArticleStatus | null>(
    searchParams.get("status")
      ? (searchParams.get("status") as ArticleStatus)
      : null
  );
  const [sortBy, setSortBy] = useState<"createdAt" | "title">(
    (searchParams.get("sortBy") as "createdAt" | "title") || "createdAt"
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">(
    (searchParams.get("sortOrder") as "asc" | "desc") || "desc"
  );
  const [page, setPage] = useState<number>(
    searchParams.get("page") ? Number(searchParams.get("page")) : 1
  );
  const [lang, setLang] = useState<"EN" | "ID" | null>(
    searchParams.get("langugage")
      ? (searchParams.get("language") as "ID" | "EN")
      : null
  );
  const [articleList, setArticleList] = useState<ArticleType[]>([]);
  const [limit] = useState(8);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const getArticleList = useCallback(async () => {
    try {
      setLoading(true);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const queryParams: any = { page, limit, sortBy, sortOrder };
      if (categoryId) queryParams.categoryId = categoryId;
      if (status) queryParams.status = status;
      if (lang) queryParams.language = lang;

      const { data } = await apiCallBe.get("/article/me/list", {
        params: queryParams,
      });

      setArticleList(data.result.data.data);
      setTotalPages(data.result.data.meta.totalPages);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [categoryId, limit, page, sortBy, sortOrder, status, lang]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const updateUrlParams = (params: Record<string, any>) => {
    const current = Object.fromEntries(searchParams.entries());
    const newParams = { ...current, ...params };
    Object.keys(newParams).forEach((key) => {
      if (
        newParams[key] === null ||
        newParams[key] === "" ||
        newParams[key] === "all"
      ) {
        delete newParams[key];
      }
    });
    const queryString = new URLSearchParams(newParams).toString();
    router.replace(`${window.location.pathname}?${queryString}`, {
      scroll: false,
    });
  };

  useEffect(() => {
    const apiCall = () => {
      getArticleList();
    };
    apiCall();
  }, [page, categoryId, status, sortBy, sortOrder, lang, getArticleList]);

  //pagination
  const prevPage = () => {
    const next = Math.max(page - 1, 1);
    setPage(next);
    updateUrlParams({ page: next });
  };
  const nextPage = () => {
    const next = Math.min(page + 1, totalPages);
    setPage(next);
    updateUrlParams({ page: next });
  };

  return {
    setCategoryId,
    setStatus,
    setSortBy,
    setSortOrder,
    categoryId,
    loading,
    status,
    sortBy,
    sortOrder,
    lang,
    setLang,
    setPage,
    updateUrlParams,
    getArticleList,
    articleList,
    totalPages,
    page,
    pagination: {
      prevPage,
      nextPage,
    },
  };
};
