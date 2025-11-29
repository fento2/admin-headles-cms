import { create } from "zustand";

type UserStateType = {
  id: string;
  name: string;
  email: string;
  role: string;
};

type UserStoreType = {
  user: UserStateType;
  isLogin: boolean;
  checkIsLogin: boolean;
  setUser: (user: UserStateType) => void;
  setIsLogin: (isLogin: boolean) => void;
  setCheckIsLogin: (checkIsLogin: boolean) => void;
  setLogout: () => void;
};
const initialState: UserStateType = {
  id: "",
  name: "",
  email: "",
  role: "",
};
export const useUserStore = create<UserStoreType>((set) => ({
  user: initialState,
  isLogin: false,
  checkIsLogin: false,
  setUser: ({ id, name, email, role }) =>
    set(() => ({
      user: {
        id,
        name,
        email,
        role,
      },
    })),

  setIsLogin: (isLogin) =>
    set(() => ({
      isLogin,
    })),

  setCheckIsLogin: (checkIsLogin) =>
    set(() => ({
      checkIsLogin,
    })),

  setLogout: () =>
    set(() => ({
      user: initialState,
      isLogin: false,
      checkIsLogin: false,
    })),
}));
