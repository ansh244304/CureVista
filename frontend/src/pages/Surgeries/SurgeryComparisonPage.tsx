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

import {
  compareSurgery,
  type Surgery,
} from "../../api/surgeryApi";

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
      <div className="min-h-screen flex items-center justify-center bg-[#F7FAFA]">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-[#D8E9E6] border-t-[#14B8A6] rounded-full animate-spin mx-auto mb-4" />

          <p className="text-gray-500">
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
      <div className="min-h-screen flex items-center justify-center bg-[#F7FAFA]">
        <div className="text-center bg-white p-8 rounded-2xl border border-[#D8E9E6] shadow-sm">
          <p className="text-red-500 mb-5">
            {error}
          </p>

          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2 rounded-lg bg-[#0B2942] text-white hover:bg-[#123B5C] transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // NO SURGERY
  // ==========================================

  if (!surgery) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7FAFA]">
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            Surgery not found.
          </p>

          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2 rounded-lg bg-[#0B2942] text-white hover:bg-[#123B5C] transition"
          >
            Go Back
          </button>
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
    <div className="min-h-screen bg-[#F7FAFA]">

      {/* ======================================
          HEADER
      ====================================== */}

      <div className="bg-[#0B2942] text-white">
        <div className="max-w-7xl mx-auto px-6 py-8">

          {/* BACK BUTTON */}

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/80 hover:text-white mb-6 transition"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          {/* SURGERY HEADER */}

          <div className="flex items-start gap-4">

            <div className="p-3 rounded-xl bg-white/10">
              <Building2 size={30} />
            </div>

            <div>

              <h1 className="text-3xl font-bold">
                {surgery.name}
              </h1>

              <p className="mt-2 text-white/70">
                Compare prices across hospitals
              </p>

              <span className="inline-block mt-3 px-3 py-1 rounded-full bg-[#14B8A6]/20 text-[#8EF1E6] text-sm">
                {surgery.category}
              </span>

            </div>
          </div>

        </div>
      </div>

      {/* ======================================
          CONTENT
      ====================================== */}

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* ====================================
            DESCRIPTION
        ==================================== */}

        {surgery.description && (
          <div className="bg-white border border-[#D8E9E6] rounded-2xl p-6 mb-8">

            <h2 className="text-lg font-semibold text-[#0B2942] mb-2">
              About this surgery
            </h2>

            <p className="text-gray-600 leading-relaxed">
              {surgery.description}
            </p>

          </div>
        )}

        {/* ====================================
            CHEAPEST HOSPITAL
        ==================================== */}

        {cheapest && (
          <div className="bg-[#EAF6F4] border border-[#BCE8E1] rounded-2xl p-5 mb-8 flex items-center gap-4">

            <div className="p-3 rounded-full bg-[#14B8A6] text-white">
              <CheckCircle size={24} />
            </div>

            <div>

              <p className="text-sm text-[#5B7570]">
                Lowest listed price
              </p>

              <h3 className="text-xl font-bold text-[#0B2942]">
                {cheapest.hospital.name}
              </h3>

              <p className="text-[#0E7C74] font-semibold">
                ₹{cheapest.price.toLocaleString("en-IN")}
              </p>

            </div>

          </div>
        )}

        {/* ====================================
            HOSPITAL TITLE
        ==================================== */}

        <div className="mb-6">

          <h2 className="text-2xl font-bold text-[#0B2942]">
            Compare Hospitals
          </h2>

          <p className="text-gray-500 mt-1">
            Compare the listed price for{" "}
            {surgery.name}
          </p>

        </div>

        {/* ====================================
            NO HOSPITALS
        ==================================== */}

        {hospitals.length === 0 ? (

          <div className="bg-white rounded-2xl border border-[#D8E9E6] p-10 text-center">

            <Building2
              size={40}
              className="mx-auto text-gray-400 mb-3"
            />

            <h3 className="font-semibold text-[#0B2942]">
              No hospitals available
            </h3>

            <p className="text-gray-500 mt-1">
              No hospital pricing is available
              for this surgery yet.
            </p>

          </div>

        ) : (

          /* ==================================
             HOSPITAL CARDS
          ================================== */

          <div className="grid gap-5">

            {hospitals.map((item) => {

              const isCheapest =
                cheapest?.id === item.id;

              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl border p-6 transition ${
                    isCheapest
                      ? "border-[#14B8A6] shadow-md"
                      : "border-[#D8E9E6]"
                  }`}
                >

                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                    {/* =========================
                        HOSPITAL INFORMATION
                    ========================= */}

                    <div className="flex gap-4 flex-1">

                      <div className="w-14 h-14 rounded-xl bg-[#EAF6F4] flex items-center justify-center text-[#0E7C74] flex-shrink-0">

                        <Building2 size={26} />

                      </div>

                      <div>

                        <div className="flex items-center gap-3 flex-wrap">

                          <h3 className="text-xl font-bold text-[#0B2942]">
                            {item.hospital.name}
                          </h3>

                          {isCheapest && (
                            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-[#14B8A6] text-white">
                              Cheapest
                            </span>
                          )}

                        </div>

                        {/* CITY */}

                        <div className="flex items-center gap-1 mt-2 text-gray-500">

                          <MapPin size={16} />

                          <span>
                            {item.hospital.city}
                          </span>

                        </div>

                        {/* ADDRESS */}

                        <p className="text-sm text-gray-400 mt-1">
                          {item.hospital.address}
                        </p>

                      </div>

                    </div>

                    {/* =========================
                        PRICE
                    ========================= */}

                    <div className="lg:text-right">

                      <p className="text-sm text-gray-500">
                        Estimated starting price
                      </p>

                      <div className="flex items-center lg:justify-end gap-1 mt-1">

                        <IndianRupee
                          size={20}
                          className="text-[#0E7C74]"
                        />

                        <span className="text-2xl font-bold text-[#0B2942]">
                          {item.price.toLocaleString("en-IN")}
                        </span>

                      </div>

                    </div>

                    {/* =========================
                        VIEW HOSPITAL
                    ========================= */}

                    <button
                      onClick={() =>
                        navigate(
                          `/hospitals/${item.hospital.id}`
                        )
                      }
                      className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B2942] text-white hover:bg-[#123B5C] transition"
                    >
                      View Hospital

                      <ExternalLink size={17} />
                    </button>

                  </div>

                  {/* =========================
                      HOSPITAL SURGERY DESCRIPTION
                  ========================= */}

                  {item.description && (
                    <div className="mt-5 pt-5 border-t border-gray-100">

                      <p className="text-sm text-gray-600">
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
          <p className="text-xs text-gray-400 mt-6 text-center">
            Prices shown are listed/estimated prices
            and may vary based on the patient's
            condition, treatment plan, room type,
            medicines, and other hospital charges.
          </p>
        )}

      </div>
    </div>
  );
};

export default CompareSurgeryPage;