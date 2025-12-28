import { useState } from "react";
import type { IResponseAPI } from "../interface/response";
import { createResumen } from "../api/api-client";
import type { IRequestAPI } from "../interface/request";

export const useResumen = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [messageError, setMessageError] = useState<string>("");
  const [resumen, setResumen] = useState<IResponseAPI | null>(null);
  const [sended, setSended] = useState<boolean>(false);

  const reset = () => {
    setLoading(false);
    setError(false);
    setMessageError("");
    setResumen(null);
    setSended(false);
  };

  const sendResumen = async (body: IRequestAPI) => {
    setSended(true);
    setLoading(true);
    setError(false);
    try {
      const response = await createResumen(body);
      setResumen(response);
    } catch (error) {
      if (error instanceof Error) {
        setMessageError(error.message);
        setError(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    messageError,
    resumen,
    sended,
    sendResumen,
    reset,
  };
};