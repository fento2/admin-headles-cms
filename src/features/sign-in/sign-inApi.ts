import { apiCallBe, ApiResponse } from "@/lib/axios/config";
import { useUserStore } from "@/lib/zustand/useStore";
import { useState } from "react";
import z from "zod";

const loginSchema = z.object({
  email: z.email().nonempty(),
  password: z.string().nonempty(),
  rememberMe: z.boolean(),
});

type ResponseData = {
  id: string;
  email: string;
  name: string;
  role: string;
  accessToken: string;
  refreshToken: string;
};

export const useLogin = () => {
  const [showPass, setShowPass] = useState(false);
  const [dataLogin, setDataLogin] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [erorr, setErorr] = useState("");
  const [loading, setLoading] = useState(false);
  const setUser = useUserStore((state) => state.setUser);
  const setIsLogin = useUserStore((state) => state.setIsLogin);

  const handleSubmit = async () => {
    try {
      const result = loginSchema.safeParse(dataLogin);
      if (!result.success) {
        console.log(result);
        setErorr(result.error.issues[0].message);
        return;
      }
      setLoading(true);
      const { data, status } = await apiCallBe.post<ApiResponse<ResponseData>>(
        "/auth/sign-in",
        result.data
      );
      if (status === 200) {
        console.log(data);
        localStorage.setItem("accessToken", data.result.data.accessToken);
        setUser(data.result.data);
        setIsLogin(true);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  return {
    showPass,
    setShowPass,
    loading,
    setErorr,
    erorr,
    setDataLogin,
    dataLogin,
    handleSubmit,
  };
};
