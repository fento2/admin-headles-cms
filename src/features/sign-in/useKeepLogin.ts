import { useEffect } from "react";
import { useUserStore } from "@/lib/zustand/useStore";
import { apiCallBe } from "@/lib/axios/config";
import { useRouter } from "next/navigation";

export const useKeepLogin = () => {
  const setUser = useUserStore((state) => state.setUser);
  const setIsLogin = useUserStore((state) => state.setIsLogin);
  const setCheckIsLogin = useUserStore((state) => state.setCheckIsLogin);
  const router = useRouter();
  //

  useEffect(() => {
    const callApi = async () => {
      const accessToken = localStorage.getItem("accessToken");
      if (!accessToken) return router.replace("/sign-in");
      try {
        setCheckIsLogin(true);

        const res = await apiCallBe.get("/auth/keep-login");
        setUser(res.data.result.data);
        setIsLogin(true);

        console.log("Keep login success");
      } catch (err) {
        console.error("Keep login failed:", err);
        router.replace("/sign-in");
      } finally {
        setCheckIsLogin(false);
      }
    };

    callApi();
  }, [setUser, setIsLogin, setCheckIsLogin, router]);
};
