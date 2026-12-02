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
  BadgeCheck,
} from "lucide-react";

import { getDoctor, type Doctor } from "../../api/doctorApi";
import { createReview, getDoctorReviews } from "../../api/reviewApi";
import type { DoctorAvailability } from "../../types/doctor";

import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";

import { Chip } from "../../components/ui/Badge";
import { Button, LinkButton } from "../../components/ui/Button";
import { StatCard } from "../../components/ui/StatCard";
import { Textarea } from "../../components/ui/Input";
import { formatCurrency } from "../../utils/formatCurrency";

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

      await createReview({ doctorId: id, rating, comment: comment.trim() });

      setRating(0);
      setComment("");
      setReviewSuccess("Review submitted successfully.");

      const reviewData = await getDoctorReviews(id);
      setReviews(reviewData.reviews || []);
    } catch (err: any) {
      console.error(err);
      setReviewError(err?.response?.data?.message || "Unable to submit review.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingState count={1} />;
  if (error || !doctor) return <ErrorState title="Doctor Not Found" message={error} />;

  return (
    <div className="cv-fade-in">
      <div className="cv-container py-10 sm:py-14">
        <div className="mx-auto max-w-5xl">

          {/* BACK */}
          <Link
            to="/doctors"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Doctors
          </Link>

          {/* PROFILE HEADER */}
          <div className="cv-card mt-6 p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">

              {doctor.user?.image ? (
                <img
                  src={doctor.user.image}
                  alt={doctor.user.name}
                  className="h-28 w-28 shrink-0 rounded-3xl object-cover ring-2 ring-brand-100"
                />
              ) : (
                <span className="flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 text-4xl font-bold text-white">
                  {doctor.user?.name?.charAt(0) || "D"}
                </span>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                    Dr. {doctor.user?.name}
                  </h1>
                  <BadgeCheck className="h-6 w-6 shrink-0 text-brand-500" />
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <Chip>
                    <Stethoscope className="h-3.5 w-3.5" />
                    {doctor.specialization}
                  </Chip>

                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 ring-1 ring-amber-200">
                      <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
                      <span className="text-sm font-bold text-amber-700">
                        {doctor.rating ? doctor.rating.toFixed(1) : "0.0"}
                      </span>
                    </span>
                    <span className="text-xs text-slate-400">Doctor Rating</span>
                  </span>
                </div>

                {doctor.qualification && (
                  <p className="mt-3 text-sm text-slate-500">{doctor.qualification}</p>
                )}

                {doctor.hospital && (
                  <div className="mt-4 flex flex-col gap-3 rounded-xl bg-navy-50 p-4 ring-1 ring-navy-100 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-navy-500">
                        <Building2 className="h-3.5 w-3.5" />
                        Practicing at
                      </p>
                      <p className="mt-1 truncate font-bold text-navy-900">
                        {doctor.hospital.name}
                      </p>
                      <p className="mt-1 flex items-start gap-1.5 text-sm text-navy-700/80">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{doctor.hospital.address}, {doctor.hospital.city}</span>
                      </p>
                    </div>

                    <LinkButton
                      to={`/hospitals/${doctor.hospital.id}`}
                      variant="outline"
                      size="sm"
                      className="shrink-0"
                    >
                      View Hospital
                    </LinkButton>
                  </div>
                )}

              </div>
            </div>

            {/* STATS */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <StatCard
                icon={BriefcaseMedical}
                label="Experience"
                value={`${doctor.experienceYrs} Years`}
                accent="brand"
              />
              <StatCard
                icon={IndianRupee}
                label="Consultation Fee"
                value={formatCurrency(doctor.consultationFee)}
                accent="navy"
              />
              <StatCard
                icon={Stethoscope}
                label="Specialization"
                value={doctor.specialization}
                accent="sky"
              />
            </div>
          </div>

          {/* ABOUT */}
          {doctor.bio && (
            <div className="cv-card mt-6 p-6 sm:p-8">
              <p className="cv-eyebrow">About</p>
              <h2 className="mt-2 text-xl font-bold text-slate-900">
                About Dr. {doctor.user?.name}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{doctor.bio}</p>
            </div>
          )}

          {/* AVAILABILITY */}
          {doctor.availability && doctor.availability.length > 0 && (
            <div className="cv-card mt-6 p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <Clock className="h-4 w-4" />
                </span>
                <h2 className="text-xl font-bold text-slate-900">Availability</h2>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {doctor.availability.map((item: DoctorAvailability) => (
                  <span
                    key={item.id}
                    className="cv-chip bg-brand-50 text-brand-700 ring-1 ring-brand-100"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    {item.day}
                    <span className="font-medium text-brand-600/80">
                      {item.startTime} – {item.endTime}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* REVIEWS */}
          <div className="cv-card mt-6 p-6 sm:p-8">

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <MessageSquare className="h-4 w-4" />
                </span>
                <h2 className="text-xl font-bold text-slate-900">Patient Reviews</h2>
              </div>

              <span className="cv-chip bg-amber-50 text-amber-700 ring-1 ring-amber-200">
                <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
                {doctor.rating ? doctor.rating.toFixed(1) : "0.0"}
              </span>
            </div>

            {/* WRITE REVIEW */}
            <div className="mt-5 rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-100">
              <h3 className="font-bold text-slate-900">Give your rating</h3>

              {/* STARS */}
              <div className="mt-3 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                    onClick={() => setRating(star)}
                    className="transition hover:scale-110"
                  >
                    <Star
                      className={`h-8 w-8 ${
                        star <= rating
                          ? "fill-gold-400 text-gold-400"
                          : "text-slate-300"
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* COMMENT */}
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your review..."
                rows={4}
                maxLength={500}
                className="mt-4 bg-white"
              />

              <p className="mt-1 text-right text-xs text-slate-400">
                {comment.length}/500
              </p>

              {reviewError && (
                <p className="mt-2 text-sm font-medium text-red-500">
                  {reviewError}
                </p>
              )}

              {reviewSuccess && (
                <p className="mt-2 text-sm font-medium text-brand-700">
                  {reviewSuccess}
                </p>
              )}

              <Button
                type="button"
                onClick={submitReview}
                disabled={submitting}
                className="mt-3"
              >
                {submitting ? "Submitting..." : "Submit Review"}
              </Button>
            </div>

            {/* REVIEW LIST */}
            <div className="mt-5 space-y-4">
              {reviews.length === 0 ? (
                <div className="rounded-xl bg-slate-50 p-8 text-center ring-1 ring-slate-100">
                  <MessageSquare className="mx-auto h-8 w-8 text-slate-300" />
                  <p className="mt-3 font-bold text-slate-800">No reviews yet</p>
                  <p className="mt-1 text-sm text-slate-500">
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
                          className="h-10 w-10 rounded-full object-cover ring-2 ring-brand-100"
                        />
                      ) : (
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 font-bold text-white">
                          {review.user?.name?.charAt(0).toUpperCase() || "P"}
                        </span>
                      )}

                      <div className="min-w-0">
                        <p className="truncate font-bold text-slate-900">
                          {review.user?.name || "Patient"}
                        </p>
                        <div className="mt-0.5 flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${
                                star <= review.rating
                                  ? "fill-gold-400 text-gold-400"
                                  : "text-slate-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {review.comment && (
                      <p className="mt-4 text-sm leading-6 text-slate-600">
                        {review.comment}
                      </p>
                    )}

                    <p className="mt-3 text-xs text-slate-400">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))
              )}
            </div>

          </div>

          {/* BOOK APPOINTMENT */}
          <Link
            to={`/appointments/${doctor.id}`}
            className="mt-8 flex w-full items-center justify-center gap-2 cv-btn cv-btn-lg"
          >
            <Calendar className="h-5 w-5" />
            Book Appointment
          </Link>

        </div>
      </div>
    </div>
  );
}
