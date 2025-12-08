"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { apiCallBe } from "./config";
import { getNewAccessToken } from "@/features/sign-in/getNewAccessToken";

export const useInterceptor = () => {
  const router = useRouter();

  useEffect(() => {
    // REQUEST INTERCEPTOR
    const reqInterceptor = apiCallBe.interceptors.request.use((config) => {
      const token = localStorage.getItem("accessToken");
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });

    // RESPONSE INTERCEPTOR
    const resInterceptor = apiCallBe.interceptors.response.use(
      (response) => response,

      async (error) => {
        const originalRequest = error.config;
        const errMsg = error.response?.data?.result?.error;

        // === CASE A: JWT EXPIRED (boleh refresh token)
        if (errMsg === "jwt expired" && !originalRequest._retry) {
          originalRequest._retry = true;
          try {
            const res = await getNewAccessToken();
            const newAccessToken = res?.data.result.data.accessToken;

            // Jika refresh token gagal → logout
            if (!newAccessToken) throw new Error("Refresh failed");

            localStorage.setItem("accessToken", newAccessToken);
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

            return apiCallBe(originalRequest);
          } catch {
            localStorage.removeItem("accessToken");
            router.replace("/sign-in");
            return Promise.reject(error);
          }
        }

        const invalidTokenErrors = [
          "jwt malformed",
          "invalid token",
          "invalid signature",
          "jwt not active",
        ];

        if (invalidTokenErrors.includes(errMsg)) {
          localStorage.removeItem("accessToken");
          router.replace("/sign-in");
          return Promise.reject(error);
        }

        return Promise.reject(error);
      }
    );

    return () => {
      apiCallBe.interceptors.request.eject(reqInterceptor);
      apiCallBe.interceptors.response.eject(resInterceptor);
    };
  }, [router]);
};
