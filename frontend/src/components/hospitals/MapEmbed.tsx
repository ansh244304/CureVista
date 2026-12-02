import { MapPin } from "lucide-react";

import type { Hospital } from "../../types/hospital";

import { getMapEmbedUrl } from "./map";

interface MapEmbedProps {
  hospital: Hospital;
}

export default function MapEmbed({ hospital }: MapEmbedProps) {
  const mapUrl = getMapEmbedUrl(hospital);

  return (
    <div className="overflow-hidden rounded-[20px] border border-cv-line bg-white">
      {mapUrl ? (
        <iframe
          title={`Map showing the location of ${hospital.name}`}
          src={mapUrl}
          className="h-60 w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="flex h-60 flex-col items-center justify-center gap-2 bg-cv-page text-cv-muted">
          <MapPin className="h-8 w-8 text-cv-primary/60" aria-hidden />
          <p className="text-sm font-semibold">Map coming soon</p>
          <p className="text-xs">A location map will be added once the address is confirmed.</p>
        </div>
      )}
    </div>
  );
}
