import type { Hospital } from "../../types/hospital";

export function hasCoordinates(hospital: Hospital) {
  return (
    Number.isFinite(hospital.latitude) &&
    Number.isFinite(hospital.longitude) &&
    !(hospital.latitude === 0 && hospital.longitude === 0)
  );
}

function destination(hospital: Hospital) {
  if (hasCoordinates(hospital)) {
    return `${hospital.latitude},${hospital.longitude}`;
  }

  const address = [hospital.address, hospital.city].filter(Boolean).join(", ");

  return address || "";
}

export function getDirectionsUrl(hospital: Hospital) {
  const target = destination(hospital);

  if (!target) return null;

  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(target)}`;
}

export function getMapEmbedUrl(hospital: Hospital) {
  const target = destination(hospital);

  if (!target) return null;

  return `https://www.google.com/maps?q=${encodeURIComponent(target)}&z=15&output=embed`;
}
