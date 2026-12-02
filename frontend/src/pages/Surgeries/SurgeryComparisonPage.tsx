import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Building2,
  MapPin,
  IndianRupee,
  CheckCircle,
  ExternalLink,
} from "lucide-react";

import { compareSurgery, type Surgery } from "../../api/surgeryApi";

import { Button } from "../../components/ui/Button";
import { Chip } from "../../components/ui/Badge";
import { formatCurrency } from "../../utils/formatCurrency";

const CompareSurgeryPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [surgery, setSurgery] = useState<Surgery | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // LOAD SURGERY COMPARISON
  // ==========================================

  useEffect(() => {
    const loadSurgery = async () => {
      if (!id) {
        setError("Surgery ID is missing");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        console.log("Fetching surgery comparison:", id);

        const response = await compareSurgery(id);

        console.log("Comparison response:", response);

        setSurgery(response.surgery);
      } catch (error: any) {
        console.error("COMPARE SURGERY ERROR:", error);

        setError(
          error?.response?.data?.message ||
            "Unable to load surgery comparison"
        );
      } finally {
        setLoading(false);
      }
    };

    loadSurgery();
  }, [id]);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="cv-fade-in flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-brand-100 border-t-brand-500" />

          <p className="text-slate-500">
            Loading surgery comparison...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="cv-fade-in flex min-h-[60vh] items-center justify-center px-6">
        <div className="cv-card max-w-md text-center">
          <p className="mb-5 text-red-500">{error}</p>

          <Button variant="navy" onClick={() => navigate(-1)}>
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  // ==========================================
  // NO SURGERY
  // ==========================================

  if (!surgery) {
    return (
      <div className="cv-fade-in flex min-h-[60vh] items-center justify-center px-6">
        <div className="text-center">
          <p className="mb-4 text-slate-600">Surgery not found.</p>

          <Button variant="navy" onClick={() => navigate(-1)}>
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  // ==========================================
  // HOSPITALS
  // ==========================================

  const hospitals = surgery.hospitals ?? [];

  // ==========================================
  // FIND CHEAPEST HOSPITAL
  // ==========================================

  const cheapest =
    hospitals.length > 0
      ? hospitals.reduce((prev, current) =>
          current.price < prev.price ? current : prev
        )
      : null;

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="cv-fade-in">
      {/* ======================================
          HEADER
      ====================================== */}

      <div className="bg-navy-900 text-white">
        <div className="cv-container py-8">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 flex items-center gap-2 text-white/70 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-white/10 p-3">
              <Building2 size={30} />
            </div>

            <div>
              <h1 className="text-3xl font-bold">{surgery.name}</h1>

              <p className="mt-2 text-white/70">
                Compare prices across hospitals
              </p>

              <div className="mt-3">
                <Chip className="bg-brand-400/20 text-brand-100 ring-brand-300/30">
                  {surgery.category}
                </Chip>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================
          CONTENT
      ====================================== */}

      <div className="cv-container py-10 sm:py-14">
        {/* ====================================
            DESCRIPTION
        ==================================== */}

        {surgery.description && (
          <div className="cv-card mb-8">
            <h2 className="mb-2 text-lg font-semibold text-navy-900">
              About this surgery
            </h2>

            <p className="leading-relaxed text-slate-600">
              {surgery.description}
            </p>
          </div>
        )}

        {/* ====================================
            CHEAPEST HOSPITAL
        ==================================== */}

        {cheapest && (
          <div className="mb-8 flex items-center gap-4 rounded-2xl border border-brand-200 bg-brand-50 p-5">
            <div className="rounded-full bg-brand-600 p-3 text-white">
              <CheckCircle size={24} />
            </div>

            <div>
              <p className="text-sm text-brand-700/80">Lowest listed price</p>

              <h3 className="text-xl font-bold text-navy-900">
                {cheapest.hospital.name}
              </h3>

              <p className="font-semibold text-brand-700">
                {formatCurrency(cheapest.price)}
              </p>
            </div>
          </div>
        )}

        {/* ====================================
            HOSPITAL TITLE
        ==================================== */}

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-navy-900">
            Compare Hospitals
          </h2>

          <p className="mt-1 text-slate-500">
            Compare the listed price for {surgery.name}
          </p>
        </div>

        {/* ====================================
            NO HOSPITALS
        ==================================== */}

        {hospitals.length === 0 ? (
          <div className="cv-card p-10 text-center">
            <Building2 size={40} className="mx-auto mb-3 text-slate-300" />

            <h3 className="font-semibold text-navy-900">
              No hospitals available
            </h3>

            <p className="mt-1 text-slate-500">
              No hospital pricing is available for this surgery yet.
            </p>
          </div>
        ) : (
          /* ==================================
             HOSPITAL CARDS
          ================================== */

          <div className="grid gap-5">
            {hospitals.map((item) => {
              const isCheapest = cheapest?.id === item.id;

              return (
                <div
                  key={item.id}
                  className={`cv-card transition ${
                    isCheapest ? "ring-2 ring-brand-500" : ""
                  }`}
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    {/* =========================
                        HOSPITAL INFORMATION
                    ========================= */}

                    <div className="flex flex-1 gap-4">
                      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                        <Building2 size={26} />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-xl font-bold text-navy-900">
                            {item.hospital.name}
                          </h3>

                          {isCheapest && (
                            <Chip className="bg-brand-600 text-white ring-brand-600">
                              Best price
                            </Chip>
                          )}
                        </div>

                        {/* CITY */}

                        <div className="mt-2 flex items-center gap-1 text-slate-500">
                          <MapPin size={16} />

                          <span>{item.hospital.city}</span>
                        </div>

                        {/* ADDRESS */}

                        <p className="mt-1 text-sm text-slate-400">
                          {item.hospital.address}
                        </p>
                      </div>
                    </div>

                    {/* =========================
                        PRICE
                    ========================= */}

                    <div className="lg:text-right">
                      <p className="text-sm text-slate-500">
                        Estimated starting price
                      </p>

                      <div className="mt-1 flex items-center gap-1 lg:justify-end">
                        <IndianRupee size={20} className="text-brand-600" />

                        <span className="text-2xl font-bold text-navy-900">
                          {item.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>

                    {/* =========================
                        VIEW HOSPITAL
                    ========================= */}

                    <Button
                      variant="navy"
                      onClick={() => navigate(`/hospitals/${item.hospital.id}`)}
                      className="justify-center"
                    >
                      View Hospital
                      <ExternalLink size={17} />
                    </Button>
                  </div>

                  {/* =========================
                      HOSPITAL SURGERY DESCRIPTION
                  ========================= */}

                  {item.description && (
                    <div className="mt-5 border-t border-slate-100 pt-5">
                      <p className="text-sm text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ====================================
            DISCLAIMER
        ==================================== */}

        {hospitals.length > 0 && (
          <p className="mt-6 text-center text-xs text-slate-400">
            Prices shown are listed/estimated prices and may vary based on the
            patient's condition, treatment plan, room type, medicines, and other
            hospital charges.
          </p>
        )}
      </div>
    </div>
  );
};

export default CompareSurgeryPage;
