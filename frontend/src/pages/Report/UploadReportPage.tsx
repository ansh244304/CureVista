import { useState } from "react";
import type {
  ChangeEvent,
  FormEvent,
} from "react";

import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  Upload,
  FileText,
  Image as ImageIcon,
  X,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";

import { uploadReport } from "../../api/reportApi";

import { Button } from "../../components/ui/Button";
import { Field, Input } from "../../components/ui/Input";
import { cn } from "../../utils/cn";

export default function UploadReportsPage() {
  const navigate = useNavigate();

  // ==========================================
  // STATE
  // ==========================================

  const [file, setFile] = useState<File | null>(null);

  const [title, setTitle] = useState("");

  const [preview, setPreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState("");

  const [error, setError] = useState("");

  // ==========================================
  // FILE SELECT
  // ==========================================

  const handleFileChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile =
      event.target.files?.[0];

    if (!selectedFile) {
      return;
    }

    setError("");
    setSuccess("");

    // ========================================
    // MAXIMUM FILE SIZE
    // ========================================

    if (
      selectedFile.size >
      10 * 1024 * 1024
    ) {
      setError(
        "File size must be less than 10 MB."
      );

      event.target.value = "";

      return;
    }

    // ========================================
    // ALLOWED FILE TYPES
    // ========================================

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/jpg",
      "application/pdf",
    ];

    if (
      !allowedTypes.includes(
        selectedFile.type
      )
    ) {
      setError(
        "Only JPG, PNG and PDF files are allowed."
      );

      event.target.value = "";

      return;
    }

    // ========================================
    // SAVE FILE
    // ========================================

    setFile(selectedFile);

    // Automatically suggest filename as title
    const fileNameWithoutExtension =
      selectedFile.name.replace(
        /\.[^/.]+$/,
        ""
      );

    setTitle(fileNameWithoutExtension);

    // ========================================
    // IMAGE PREVIEW
    // ========================================

    if (
      selectedFile.type.startsWith(
        "image/"
      )
    ) {
      const objectUrl =
        URL.createObjectURL(
          selectedFile
        );

      setPreview(objectUrl);
    } else {
      setPreview(null);
    }
  };

  // ==========================================
  // REMOVE FILE
  // ==========================================

  const removeFile = () => {
    setFile(null);
    setTitle("");
    setPreview(null);
    setError("");
    setSuccess("");
  };

  // ==========================================
  // UPLOAD REPORT
  // ==========================================

  const handleSubmit = async (
    event: FormEvent
  ) => {
    event.preventDefault();

    // ========================================
    // CHECK FILE
    // ========================================

    if (!file) {
      setError(
        "Please select a medical report first."
      );

      return;
    }

    // ========================================
    // CHECK TITLE
    // ========================================

    if (!title.trim()) {
      setError(
        "Please enter a report title."
      );

      return;
    }

    try {
      setLoading(true);

      setError("");
      setSuccess("");

      // ======================================
      // SEND TO BACKEND
      // ======================================

      const response =
        await uploadReport(
          file,
          title.trim()
        );

      console.log(
        "Report upload response:",
        response
      );

      // ======================================
      // SUCCESS
      // ======================================

      setSuccess(
        "Medical report uploaded successfully!"
      );

      setFile(null);
      setTitle("");
      setPreview(null);

    } catch (err: unknown) {
      console.error(
        "Report upload error:",
        err
      );

      // ======================================
      // AXIOS ERROR
      // ======================================

      if (
        axios.isAxiosError(err)
      ) {
        console.log(
          "Backend response:",
          err.response?.data
        );

        setError(
          err.response?.data?.message ||
            "Unable to upload report."
        );
      } else {
        setError(
          "Unable to upload report."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // FILE SIZE
  // ==========================================

  const formatFileSize = (
    bytes: number
  ) => {
    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (
      bytes <
      1024 * 1024
    ) {
      return `${(
        bytes / 1024
      ).toFixed(1)} KB`;
    }

    return `${(
      bytes /
      (1024 * 1024)
    ).toFixed(1)} MB`;
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <main className="cv-fade-in min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">

        {/* BACK BUTTON */}

        <button
          type="button"
          onClick={() =>
            navigate(-1)
          }
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-brand-600"
        >
          <ArrowLeft className="h-4 w-4" />

          Back
        </button>

        {/* MAIN CARD */}

        <div className="cv-card overflow-hidden p-0">

          {/* HEADER */}

          <div className="border-b border-slate-100 bg-gradient-to-b from-brand-50/70 to-white px-6 py-8 sm:px-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
              <FileText className="h-6 w-6" />
            </div>

            <p className="cv-eyebrow mt-5">
              Medical records
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Upload Reports
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
              Upload your medical reports,
              prescriptions, test results or
              other healthcare documents.
            </p>
          </div>

          {/* BODY */}

          <div className="px-6 py-7 sm:px-8">

            {/* SUCCESS */}

            {success && (
              <div className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700">
                <CheckCircle className="h-5 w-5 shrink-0" />

                {success}
              </div>
            )}

            {/* ERROR */}

            {error && (
              <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* SELECT FILE */}

              {!file && (
                <label
                  htmlFor="report"
                  className={cn(
                    "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50/30 px-6 py-14 text-center transition hover:border-brand-400 hover:bg-brand-50/60"
                  )}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                    <Upload className="h-8 w-8" />
                  </div>

                  <h2 className="mt-5 text-lg font-semibold text-slate-800">
                    Choose your report
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    Click to browse files
                  </p>

                  <p className="mt-3 text-xs text-slate-400">
                    JPG, PNG or PDF • Maximum 10 MB
                  </p>

                  <input
                    id="report"
                    type="file"
                    accept="
                      image/jpeg,
                      image/png,
                      image/jpg,
                      application/pdf
                    "
                    onChange={
                      handleFileChange
                    }
                    className="hidden"
                  />
                </label>
              )}

              {/* REPORT TITLE */}

              <Field
                label="Report Title"
                htmlFor="title"
              >
                <Input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(event) =>
                    setTitle(event.target.value)
                  }
                  placeholder="e.g. Blood Test Report"
                />
              </Field>

              {/* SELECTED FILE */}

              {file && (
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">

                  {/* FILE INFO */}

                  <div className="flex items-center justify-between gap-4 border-b border-slate-200 p-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm">
                        {file.type.startsWith(
                          "image/"
                        ) ? (
                          <ImageIcon className="h-5 w-5" />
                        ) : (
                          <FileText className="h-5 w-5" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800">
                          {file.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {formatFileSize(
                            file.size
                          )}
                        </p>
                      </div>
                    </div>

                    {/* REMOVE */}

                    <button
                      type="button"
                      onClick={removeFile}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                      aria-label="Remove file"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* IMAGE PREVIEW */}

                  {preview && (
                    <div className="bg-white p-4">
                      <img
                        src={preview}
                        alt="Report preview"
                        className="mx-auto max-h-[500px] w-auto max-w-full rounded-xl object-contain"
                      />
                    </div>
                  )}

                  {/* PDF PREVIEW */}

                  {!preview && (
                    <div className="flex flex-col items-center justify-center bg-white px-6 py-12 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
                        <FileText className="h-7 w-7" />
                      </div>

                      <p className="mt-4 text-sm font-semibold text-slate-700">
                        PDF report selected
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        File will be uploaded securely.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* UPLOAD BUTTON */}

              {file && (
                <Button
                  type="submit"
                  size="lg"
                  disabled={loading}
                  className="w-full"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />

                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="h-5 w-5" />

                      Upload Report
                    </>
                  )}
                </Button>
              )}

            </form>

            {/* INFORMATION */}

            <div className="mt-7 rounded-2xl bg-navy-50 p-5">
              <p className="text-sm font-semibold text-navy-800">
                Supported documents
              </p>

              <ul className="mt-3 space-y-2 text-xs leading-5 text-navy-600">
                <li>
                  • Blood test reports
                </li>

                <li>
                  • X-ray / scan reports
                </li>

                <li>
                  • Prescriptions
                </li>

                <li>
                  • Previous medical documents
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
