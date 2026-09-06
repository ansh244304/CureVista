// src/pages/Reports/UploadReportsPage.tsx

import { useState } from "react";
import type {
  ChangeEvent,
  FormEvent,
} from "react";

import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  IconUpload,
  IconFileText,
  IconPhoto,
  IconX,
  IconCheck,
  IconArrowLeft,
} from "@tabler/icons-react";

import { uploadReport } from "../../api/reportApi";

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
    <main
      className="
        min-h-screen
        bg-slate-50
        px-4
        py-10
        sm:px-6
        lg:px-8
      "
    >
      <div
        className="
          mx-auto
          max-w-3xl
        "
      >

        {/* BACK BUTTON */}

        <button
          type="button"
          onClick={() =>
            navigate(-1)
          }
          className="
            mb-6
            flex
            items-center
            gap-2
            text-sm
            font-semibold
            text-slate-600
            transition
            hover:text-teal-600
          "
        >
          <IconArrowLeft
            className="h-4 w-4"
          />

          Back
        </button>

        {/* MAIN CARD */}

        <div
          className="
            overflow-hidden
            rounded-3xl
            border
            border-slate-200
            bg-white
            shadow-sm
          "
        >

          {/* HEADER */}

          <div
            className="
              border-b
              border-slate-100
              px-6
              py-7
              sm:px-8
            "
          >
            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-teal-50
                text-teal-600
              "
            >
              <IconFileText
                className="h-6 w-6"
              />
            </div>

            <p
              className="
                mt-5
                text-sm
                font-semibold
                uppercase
                tracking-wide
                text-teal-600
              "
            >
              Medical Records
            </p>

            <h1
              className="
                mt-2
                text-3xl
                font-bold
                text-[#0B2942]
              "
            >
              Upload Reports
            </h1>

            <p
              className="
                mt-3
                max-w-xl
                text-sm
                leading-6
                text-slate-500
              "
            >
              Upload your medical reports,
              prescriptions, test results or
              other healthcare documents.
            </p>
          </div>

          {/* BODY */}

          <div
            className="
              px-6
              py-7
              sm:px-8
            "
          >

            {/* SUCCESS */}

            {success && (
              <div
                className="
                  mb-6
                  flex
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-green-200
                  bg-green-50
                  p-4
                  text-sm
                  font-medium
                  text-green-700
                "
              >
                <IconCheck
                  className="h-5 w-5 shrink-0"
                />

                {success}
              </div>
            )}

            {/* ERROR */}

            {error && (
              <div
                className="
                  mb-6
                  rounded-xl
                  border
                  border-red-200
                  bg-red-50
                  p-4
                  text-sm
                  font-medium
                  text-red-600
                "
              >
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* REPORT TITLE */}

              <div>
                <label
                  htmlFor="title"
                  className="
                    mb-2
                    block
                    text-sm
                    font-semibold
                    text-slate-700
                  "
                >
                  Report Title
                </label>

                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(event) =>
                    setTitle(event.target.value)
                  }
                  placeholder="e.g. Blood Test Report"
                  className="
                    w-full
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    px-4
                    py-3
                    text-sm
                    text-slate-800
                    outline-none
                    transition
                    placeholder:text-slate-400
                    focus:border-teal-500
                    focus:ring-2
                    focus:ring-teal-100
                  "
                />
              </div>

              {/* SELECT FILE */}

              {!file && (
                <label
                  htmlFor="report"
                  className="
                    flex
                    cursor-pointer
                    flex-col
                    items-center
                    justify-center
                    rounded-2xl
                    border-2
                    border-dashed
                    border-slate-200
                    bg-slate-50
                    px-6
                    py-14
                    text-center
                    transition
                    hover:border-teal-400
                    hover:bg-teal-50/40
                  "
                >
                  <div
                    className="
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-full
                      bg-teal-100
                      text-teal-600
                    "
                  >
                    <IconUpload
                      className="h-8 w-8"
                    />
                  </div>

                  <h2
                    className="
                      mt-5
                      text-lg
                      font-semibold
                      text-slate-800
                    "
                  >
                    Choose your report
                  </h2>

                  <p
                    className="
                      mt-2
                      text-sm
                      text-slate-500
                    "
                  >
                    Click to browse files
                  </p>

                  <p
                    className="
                      mt-3
                      text-xs
                      text-slate-400
                    "
                  >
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

              {/* SELECTED FILE */}

              {file && (
                <div
                  className="
                    overflow-hidden
                    rounded-2xl
                    border
                    border-slate-200
                    bg-slate-50
                  "
                >

                  {/* FILE INFO */}

                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      gap-4
                      border-b
                      border-slate-200
                      p-4
                    "
                  >
                    <div
                      className="
                        flex
                        min-w-0
                        items-center
                        gap-3
                      "
                    >
                      <div
                        className="
                          flex
                          h-11
                          w-11
                          shrink-0
                          items-center
                          justify-center
                          rounded-xl
                          bg-white
                          text-teal-600
                          shadow-sm
                        "
                      >
                        {file.type.startsWith(
                          "image/"
                        ) ? (
                          <IconPhoto
                            className="h-5 w-5"
                          />
                        ) : (
                          <IconFileText
                            className="h-5 w-5"
                          />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p
                          className="
                            truncate
                            text-sm
                            font-semibold
                            text-slate-800
                          "
                        >
                          {file.name}
                        </p>

                        <p
                          className="
                            mt-1
                            text-xs
                            text-slate-400
                          "
                        >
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
                      className="
                        flex
                        h-9
                        w-9
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        text-slate-400
                        transition
                        hover:bg-red-50
                        hover:text-red-500
                      "
                      aria-label="Remove file"
                    >
                      <IconX
                        className="h-5 w-5"
                      />
                    </button>
                  </div>

                  {/* IMAGE PREVIEW */}

                  {preview && (
                    <div
                      className="
                        bg-white
                        p-4
                      "
                    >
                      <img
                        src={preview}
                        alt="Report preview"
                        className="
                          mx-auto
                          max-h-[500px]
                          w-auto
                          max-w-full
                          rounded-xl
                          object-contain
                        "
                      />
                    </div>
                  )}

                  {/* PDF PREVIEW */}

                  {!preview && (
                    <div
                      className="
                        flex
                        flex-col
                        items-center
                        justify-center
                        bg-white
                        px-6
                        py-12
                        text-center
                      "
                    >
                      <div
                        className="
                          flex
                          h-14
                          w-14
                          items-center
                          justify-center
                          rounded-full
                          bg-red-50
                          text-red-500
                        "
                      >
                        <IconFileText
                          className="h-7 w-7"
                        />
                      </div>

                      <p
                        className="
                          mt-4
                          text-sm
                          font-semibold
                          text-slate-700
                        "
                      >
                        PDF report selected
                      </p>

                      <p
                        className="
                          mt-1
                          text-xs
                          text-slate-400
                        "
                      >
                        File will be uploaded securely.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* UPLOAD BUTTON */}

              {file && (
                <button
                  type="submit"
                  disabled={loading}
                  className="
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-teal-600
                    px-5
                    py-4
                    text-sm
                    font-semibold
                    text-white
                    shadow-lg
                    shadow-teal-600/20
                    transition
                    hover:bg-teal-700
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  {loading ? (
                    <>
                      <span
                        className="
                          h-5
                          w-5
                          animate-spin
                          rounded-full
                          border-2
                          border-white/40
                          border-t-white
                        "
                      />

                      Uploading...
                    </>
                  ) : (
                    <>
                      <IconUpload
                        className="h-5 w-5"
                      />

                      Upload Report
                    </>
                  )}
                </button>
              )}

            </form>

            {/* INFORMATION */}

            <div
              className="
                mt-7
                rounded-2xl
                bg-slate-50
                p-5
              "
            >
              <p
                className="
                  text-sm
                  font-semibold
                  text-slate-700
                "
              >
                Supported documents
              </p>

              <ul
                className="
                  mt-3
                  space-y-2
                  text-xs
                  leading-5
                  text-slate-500
                "
              >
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