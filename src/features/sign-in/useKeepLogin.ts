import { apiCallBe } from "@/lib/axios/config";
import { useUserStore } from "@/lib/zustand/useStore";
import { isAxiosError } from "axios";
import { useEffect } from "react";
import { getNewAccessToken } from "./getNewAccessToken";
import { useRouter } from "next/navigation";

export const useKeepLogin = () => {
  const setUser = useUserStore((state) => state.setUser);
  const setIsLogin = useUserStore((state) => state.setIsLogin);
  const setCheckIsLogin = useUserStore((state) => state.setCheckIsLogin);
  const router = useRouter();

  useEffect(() => {
    const callApi = async () => {
      try {
        setCheckIsLogin(true);

        const accessToken = localStorage.getItem("accessToken");

        if (!accessToken) return router.replace("/sign-in");

        const res = await apiCallBe.get("/auth/keep-login", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        setUser(res.data.result.data);
        setIsLogin(true);
        console.log("keep login success");
      } catch (error) {
        if (!isAxiosError(error)) {
          console.error(error);
          return router.replace("/sign-in");
        }

        const isExpired = error.response?.data.result.error === "jwt expired";

        if (!isExpired) {
          console.error("Keep login failed:", error);
          return router.replace("/sign-in");
        }

        try {
          const res = await getNewAccessToken();

          if (!res) return router.replace("/sign-in");

          const newAccessToken = res.data.result.data.accessToken;

          localStorage.setItem("accessToken", newAccessToken);

          const retry = await apiCallBe.get("/auth/keep-login", {
            headers: {
              Authorization: `Bearer ${newAccessToken}`,
            },
          });
          console.log("ini retry", retry);
          setUser(retry.data.result.data);
          setIsLogin(true);
        } catch (error) {
          console.error("Refresh token failed:", error);
          return router.replace("/sign-in");
        }
      } finally {
        setCheckIsLogin(false);
      }
    };

    callApi();
  }, [setUser, setCheckIsLogin, setIsLogin, router]);
};
