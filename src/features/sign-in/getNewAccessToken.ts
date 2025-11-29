import { apiCallBe } from "@/lib/axios/config";

export const getNewAccessToken = async () => {
  try {
    const res = await apiCallBe.get("/auth/new-access-token");
    console.log(res);
    return res;
  } catch (error) {
    console.log(error);
    return null;
  }
};
