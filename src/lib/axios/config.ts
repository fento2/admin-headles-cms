import axios from "axios";

const BE_URL = process.env.NEXT_PUBLIC_URL_BE;

export const apiCallBe = axios.create({
  baseURL: BE_URL,
  withCredentials: true,
});

export type ApiResponse<DataType> = {
  result: {
    message: string;
    data: DataType;
  };
};
