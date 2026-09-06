// src/pages/Doctors/DoctorDetailsPage.tsx

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Calendar,
  Clock,
  Stethoscope,
  Star,
  MapPin,
  Building2,
  IndianRupee,
  BriefcaseMedical,
  MessageSquare,
} from "lucide-react";

import {
  getDoctor,
  type Doctor,
} from "../../api/doctorApi";

import {
  createReview,
  getDoctorReviews,
} from "../../api/reviewApi";

import type { DoctorAvailability } from "../../types/doctor";

import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";

export default function DoctorDetailsPage() {
  const { id } = useParams();

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [reviews, setReviews] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  useEffect(() => {
    const loadDoctor = async () => {
      if (!id) {
        setError("Doctor ID is missing.");
        setLoading(false);
        return;
      }

      try {
        const data = await getDoctor(id);

        setDoctor(data.doctor || data);

        const reviewData = await getDoctorReviews(id);

        setReviews(reviewData.reviews || []);
      } catch (err) {
        console.error(err);
        setError("Unable to load doctor.");
      } finally {
        setLoading(false);
      }
    };

    loadDoctor();
  }, [id]);

  const submitReview = async () => {
    if (!id) return;

    setReviewError("");
    setReviewSuccess("");

    if (rating === 0) {
      setReviewError("Please select a rating.");
      return;
    }

    if (!comment.trim()) {
      setReviewError("Please write a review.");
      return;
    }

    try {
      setSubmitting(true);

      await createReview({
        doctorId: id,
        rating,
        comment: comment.trim(),
      });

      setRating(0);
      setComment("");

      setReviewSuccess(
        "Review submitted successfully."
      );

      const reviewData = await getDoctorReviews(id);

      setReviews(reviewData.reviews || []);

    } catch (err: unknown) {
      console.error(err);

      setReviewError(
        err?.response?.data?.message ||
          "Unable to submit review."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingState count={1} />;
  }

  if (error || !doctor) {
    return (
      <ErrorState
        title="Doctor Not Found"
        message={error}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">

      <div className="mx-auto max-w-5xl">

        {/* BACK */}

        <Link
          to="/doctors"
          className="inline-flex items-center gap-2 text-sm font-semibold text-teal-600 hover:text-teal-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Doctors
        </Link>


        {/* DOCTOR CARD */}

        <div className="mt-6 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">

          {/* HEADER */}

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

            {doctor.user?.image ? (
              <img
                src={doctor.user.image}
                alt={doctor.user.name}
                className="h-28 w-28 rounded-3xl object-cover ring-2 ring-teal-50"
              />
            ) : (
              <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl bg-teal-50 text-teal-600">
                <Stethoscope className="h-12 w-12" />
              </div>
            )}

            <div className="flex-1">

              <h1 className="text-3xl font-bold text-slate-900">
                Dr. {doctor.user?.name}
              </h1>

              <p className="mt-2 font-semibold text-teal-600">
                {doctor.specialization}
              </p>

              {doctor.qualification && (
                <p className="mt-2 text-slate-500">
                  {doctor.qualification}
                </p>
              )}

              {/* DOCTOR RATING */}

              <div className="mt-3 flex items-center gap-2">

                <div className="flex items-center gap-1 rounded-lg bg-amber-50 px-3 py-1.5">

                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />

                  <span className="font-bold text-amber-700">
                    {doctor.rating
                      ? doctor.rating.toFixed(1)
                      : "0.0"}
                  </span>

                </div>

                <span className="text-sm text-slate-400">
                  Doctor Rating
                </span>

              </div>

            </div>

          </div>


          {/* ABOUT */}

          {doctor.bio && (
            <div className="mt-8">

              <h2 className="text-xl font-bold text-slate-900">
                About Doctor
              </h2>

              <p className="mt-3 leading-7 text-slate-500">
                {doctor.bio}
              </p>

            </div>
          )}


          {/* STATS */}

          <div className="mt-8 grid gap-4 sm:grid-cols-3">

            <Stat
              title="Experience"
              value={`${doctor.experienceYrs} Years`}
              icon={
                <BriefcaseMedical className="h-5 w-5" />
              }
            />

            <Stat
              title="Consultation"
              value={`₹${doctor.consultationFee}`}
              icon={
                <IndianRupee className="h-5 w-5" />
              }
            />

            <Stat
              title="Specialization"
              value={doctor.specialization}
              icon={
                <Stethoscope className="h-5 w-5" />
              }
            />

          </div>


          {/* HOSPITAL */}

          {doctor.hospital && (
            <div className="mt-8">

              <div className="flex items-center gap-2">

                <Building2 className="h-5 w-5 text-teal-600" />

                <h2 className="text-xl font-bold text-slate-900">
                  Hospital
                </h2>

              </div>

              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                  <div>

                    <h3 className="text-lg font-bold text-slate-900">
                      {doctor.hospital.name}
                    </h3>

                    <div className="mt-2 flex items-start gap-2 text-sm text-slate-500">

                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />

                      <span>
                        {doctor.hospital.address},{" "}
                        {doctor.hospital.city}
                      </span>

                    </div>

                    {/* HOSPITAL RATING */}

                    <div className="mt-3 flex items-center gap-2">

                      <div className="flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1">

                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />

                        <span className="font-bold text-amber-700">
                          4.5
                        </span>

                      </div>

                      <span className="text-xs text-slate-400">
                        Hospital Rating
                      </span>

                    </div>

                  </div>


                  <Link
                    to={`/hospitals/${doctor.hospital.id}`}
                    className="inline-flex items-center justify-center rounded-xl border border-teal-600 px-5 py-3 text-sm font-semibold text-teal-600 transition hover:bg-teal-600 hover:text-white"
                  >
                    View Hospital
                  </Link>

                </div>

              </div>

            </div>
          )}


          {/* AVAILABILITY */}

          {doctor.availability &&
            doctor.availability.length > 0 && (
              <div className="mt-8">

                <div className="flex items-center gap-2">

                  <Clock className="h-5 w-5 text-teal-600" />

                  <h2 className="text-xl font-bold text-slate-900">
                    Availability
                  </h2>

                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">

                  {doctor.availability.map(
                    (item: DoctorAvailability) => (
                      <div
                        key={item.id}
                        className="rounded-xl bg-slate-50 p-4"
                      >

                        <p className="font-semibold text-slate-800">
                          {item.day}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          {item.startTime} -{" "}
                          {item.endTime}
                        </p>

                      </div>
                    )
                  )}

                </div>

              </div>
            )}


          {/* REVIEWS */}

          <div className="mt-8 border-t border-slate-200 pt-8">

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-2">

                <MessageSquare className="h-5 w-5 text-teal-600" />

                <h2 className="text-xl font-bold text-slate-900">
                  Patient Reviews
                </h2>

              </div>

              <div className="flex items-center gap-1">

                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />

                <span className="font-bold text-slate-800">
                  {doctor.rating
                    ? doctor.rating.toFixed(1)
                    : "0.0"}
                </span>

              </div>

            </div>


            {/* WRITE REVIEW */}

            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">

              <h3 className="font-bold text-slate-900">
                Give your rating
              </h3>

              {/* STARS */}

              <div className="mt-3 flex gap-1">

                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() =>
                      setRating(star)
                    }
                  >
                    <Star
                      className={`h-8 w-8 ${
                        star <= rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-300"
                      }`}
                    />
                  </button>
                ))}

              </div>


              {/* COMMENT */}

              <textarea
                value={comment}
                onChange={(e) =>
                  setComment(e.target.value)
                }
                placeholder="Write your review..."
                rows={4}
                maxLength={500}
                className="mt-4 w-full resize-none rounded-xl border border-slate-200 bg-white p-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
              />


              {/* ERROR */}

              {reviewError && (
                <p className="mt-2 text-sm text-red-500">
                  {reviewError}
                </p>
              )}


              {/* SUCCESS */}

              {reviewSuccess && (
                <p className="mt-2 text-sm text-green-600">
                  {reviewSuccess}
                </p>
              )}


              <button
                type="button"
                onClick={submitReview}
                disabled={submitting}
                className="mt-3 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting
                  ? "Submitting..."
                  : "Submit Review"}
              </button>

            </div>


            {/* REVIEW LIST */}

            <div className="mt-5 space-y-4">

              {reviews.length === 0 ? (

                <div className="rounded-xl bg-slate-50 p-6 text-center">

                  <MessageSquare className="mx-auto h-8 w-8 text-slate-300" />

                  <p className="mt-2 font-semibold text-slate-700">
                    No reviews yet
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    Be the first patient to review this doctor.
                  </p>

                </div>

              ) : (

                reviews.map((review) => (

                  <div
                    key={review.id}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >

                    <div className="flex items-center gap-3">

                      {review.user?.image ? (
                        <img
                          src={review.user.image}
                          alt={review.user.name}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 font-bold text-teal-600">
                          {review.user?.name
                            ?.charAt(0)
                            .toUpperCase() || "P"}
                        </div>
                      )}

                      <div>

                        <p className="font-semibold text-slate-800">
                          {review.user?.name || "Patient"}
                        </p>

                        <div className="flex gap-1">

                          {[1, 2, 3, 4, 5].map(
                            (star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= review.rating
                                    ? "fill-amber-400 text-amber-400"
                                    : "text-slate-300"
                                }`}
                              />
                            )
                          )}

                        </div>

                      </div>

                    </div>


                    {review.comment && (
                      <p className="mt-4 text-sm leading-6 text-slate-600">
                        {review.comment}
                      </p>
                    )}


                    <p className="mt-3 text-xs text-slate-400">
                      {new Date(
                        review.createdAt
                      ).toLocaleDateString()}
                    </p>

                  </div>

                ))

              )}

            </div>

          </div>


          {/* BOOK APPOINTMENT */}

          <Link
            to={`/appointments/${doctor.id}`}
            className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-teal-600 py-4 font-semibold text-white transition hover:bg-teal-700"
          >
            <Calendar className="h-5 w-5" />

            Book Appointment
          </Link>

        </div>

      </div>

    </div>
  );
}


/* STAT COMPONENT */

function Stat({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-5">

      <div className="flex items-center gap-2 text-teal-600">
        {icon}

        <p className="text-sm text-slate-500">
          {title}
        </p>
      </div>

      <p className="mt-2 font-bold text-slate-900">
        {value}
      </p>

    </div>
  );
}