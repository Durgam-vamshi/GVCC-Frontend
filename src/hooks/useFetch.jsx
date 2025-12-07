import { useState, useEffect } from "react";
import api from "../services/api";

export const useFetch = (endpoint, options = {}, deps = []) => {
  const [data, setData] = useState(options.initialData || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      let result;
      if (options.method === "POST") {
        result = await api.post(endpoint, options.body);
      } else {
        result = await api.get(endpoint, options.params);
      }
      setData(result);
      setError(null);
    } catch (err) {
      console.error(err);
      setError(err.response?.data || { message: "Server error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, deps);

  return { data, loading, error, refetch: fetchData };
};
