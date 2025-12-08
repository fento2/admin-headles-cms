// import { apiCallBe } from "@/lib/axios/config";
// import { ArticleStatus, ArticleType } from "../type";

// export type GetMyArticlesParams = {
//   page?: number;
//   limit?: number;
//   categoryId?: number;
//   status?: ArticleStatus;
//   sortBy?: "createdAt" | "title";
//   sortOrder?: "asc" | "desc";
//   language?: "EN" | "ID";
// };

// export const getMyArticlesServer = async (params: GetMyArticlesParams) => {
//   const {
//     page = 1,
//     limit = 8,
//     categoryId,
//     status,
//     sortBy = "createdAt",
//     sortOrder = "desc",
//     language,
//   } = params;

//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   const queryParams: Record<string, any> = { page, limit, sortBy, sortOrder };
//   if (categoryId) queryParams.categoryId = categoryId;
//   if (status) queryParams.status = status;
//   if (language) queryParams.language = language;

//   const { data } = await apiCallBe.get("/article/me/list", {
//     params: queryParams,
//   });

//   return {
//     articles: data.result.data.data as ArticleType[],
//     meta: data.result.data.meta,
//   };
// };
