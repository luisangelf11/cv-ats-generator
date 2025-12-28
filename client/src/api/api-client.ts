import axios from "axios";
import type { IResponseAPI } from "../interface/response";
import type { IRequestAPI } from "../interface/request";

export const createResumen = async (body: IRequestAPI): Promise<IResponseAPI> => {
  const { data } = await axios.post<IResponseAPI>(
    `${import.meta.env.VITE_PUBLIC_API}/files/create-resume`,
    body
  );
  return data;
};
