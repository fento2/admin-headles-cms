import { apiCallBe } from "@/lib/axios/config";
import { useEffect, useState } from "react";

export type Category = {
  id: number;
  nameID: string;
  nameEN: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  articles: unknown[];
};
export const useGetCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const fetchCategories = async () => {
    try {
      const { data } = await apiCallBe.get("/category");
      setCategories(data.result.data);
      console.log(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const call = () => {
      fetchCategories();
    };
    call();
  }, []);

  return {
    categories,
    fetchCategories,
  };
};
