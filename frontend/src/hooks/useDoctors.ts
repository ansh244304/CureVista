// src/hooks/useDoctors.ts

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  getDoctors,
} from "../api/doctorApi";

import type {
  Doctor,
} from "../types/doctor";


export default function useDoctors() {

  const [
    doctors,
    setDoctors,
  ] = useState<Doctor[]>([]);


  const [
    loading,
    setLoading,
  ] = useState(true);


  const [
    error,
    setError,
  ] = useState("");


  const loadDoctors =
    useCallback(async () => {

      try {

        setLoading(true);

        setError("");

        const data =
          await getDoctors();

        setDoctors(
          data.doctors
        );

      } catch (error) {

        console.error(
          "Doctor API error:",
          error
        );

        setError(
          "Unable to load doctors."
        );

        setDoctors([]);

      } finally {

        setLoading(false);

      }

    }, []);


  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadDoctors();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadDoctors]);


  return {

    doctors,

    loading,

    error,

    reload: loadDoctors,

  };
}