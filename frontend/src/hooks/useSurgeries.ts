// src/hooks/useSurgeries.ts

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  getSurgeries,
} from "../api/surgeryApi";

import type {
  Surgery,
} from "../types/surgery";


export default function useSurgeries() {

  const [
    surgeries,
    setSurgeries,
  ] = useState<Surgery[]>([]);


  const [
    loading,
    setLoading,
  ] = useState(true);


  const [
    error,
    setError,
  ] = useState("");


  const loadSurgeries =
    useCallback(async () => {

      try {

        setLoading(true);

        setError("");

        const data =
          await getSurgeries();

        setSurgeries(
          data.surgeries
        );

      } catch (error) {

        console.error(
          "Surgery API error:",
          error
        );

        setError(
          "Unable to load surgeries."
        );

        setSurgeries([]);

      } finally {

        setLoading(false);

      }

    }, []);


  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadSurgeries();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadSurgeries]);


  return {

    surgeries,

    loading,

    error,

    reload: loadSurgeries,

  };
}