"use client";
import { apiCallBe } from "@/lib/axios/config";
import { useSaveButtonStore } from "@/lib/zustand/useSaveButtonStore";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
type UseUploadBannerProps = {
  articleId: number | null;
};

type ResponseImage = {
  id: number;
  url: string;
  publicId: string;
  alt: string;
  width: number | null;
  height: number | null;
  format: string | null;
  folderId: number;
  createdAt: Date;
  updatedAt: Date;
};
export const useUploadImages = ({ articleId }: UseUploadBannerProps) => {
  const setIsLoadingSave = useSaveButtonStore((state) => state.setLoadingSave);
  const setIsSaved = useSaveButtonStore((state) => state.setSaved);
  const setIsFailed = useSaveButtonStore((state) => state.setFailed);

  const handleUploadImages = async (
    e: React.ChangeEvent<HTMLInputElement>,
    maxFiles: number
  ): Promise<ResponseImage[] | null> => {
    const files = e.target.files;
    if (!files || files.length === 0) return null;

    if (files.length > maxFiles) {
      alert(`Maksimal upload ${maxFiles} gambar.`);
      e.target.value = "";
      return null;
    }

    const formData = new FormData();

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      if (file.size > MAX_FILE_SIZE) {
        alert(`File "${file.name}" terlalu besar (max 5MB).`);
        e.target.value = "";
        return null;
      }

      if (!file.type.startsWith("image/")) {
        alert(`"${file.name}" bukan file gambar.`);
        e.target.value = "";
        return null;
      }

      formData.append("images", file);
    }

    if (!articleId) return null;

    try {
      setIsLoadingSave(true);
      setIsSaved(false);
      setIsFailed(false);

      const { data } = await apiCallBe.post(
        `/asset/images/${articleId}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setIsSaved(true);
      console.log(data);
      const uploadedImages: ResponseImage[] = data.result.data;
      return uploadedImages;
    } catch (err) {
      setIsSaved(false);
      setIsFailed(true);
      console.error("Upload images failed:", err);
      return null;
    } finally {
      e.target.value = "";
    }
  };

  return {
    handleUploadImages,
  };
};
