import { Descendant } from "slate";
import { Category } from "../categories/api/useGetCategory";

export type ArticleType = {
  id: number;
  title: string;
  slug: string;
  content: Descendant[];
  coverImage: string | null;
  alt: string;
  categoryId: number;
  language: string;
  authorId: string;
  author: Author;
  status: string;
  scheduledAt: string | null;
  publishedAt: string | null;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
  category: Category;
};
type Author = {
  name: string;
};
export type Meta = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type GetAllArticleResponseData = {
  data: ArticleType[];
  meta: Meta;
};

export type GetAllArticleResponse = {
  result: {
    message: string;
    data: GetAllArticleResponseData;
  };
};

export type ArticleStatus = "DRAFT" | "PUBLISHED" | null;
