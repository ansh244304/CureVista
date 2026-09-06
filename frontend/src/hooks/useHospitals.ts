// src/hooks/useHospitals.ts

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  getHospitals,
} from "../api/hospitalApi";

import type {
  Hospital,
} from "../types/hospital";


export default function useHospitals() {

  const [
    hospitals,
    setHospitals,
  ] = useState<Hospital[]>([]);


  const [
    loading,
    setLoading,
  ] = useState(true);


  const [
    error,
    setError,
  ] = useState("");


  const loadHospitals =
    useCallback(async () => {

      try {

        setLoading(true);

        setError("");

        const data =
          await getHospitals();

        setHospitals(
          data.hospitals
        );

      } catch (error) {

        console.error(
          "Hospital API error:",
          error
        );

        setError(
          "Unable to load hospitals."
        );

        setHospitals([]);

      } finally {

        setLoading(false);

      }

    }, []);


  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadHospitals();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadHospitals]);


  return {

    hospitals,

    loading,

    error,

    reload: loadHospitals,

  };
}