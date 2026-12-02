// src/types/hospital.ts

export interface Hospital {
  id: string;

  name: string;

  city: string;

  address: string;

  latitude: number;

  longitude: number;

  description?: string | null;

  imageUrl?: string | null;

  email?: string | null;

  phone?: string | null;

  website?: string | null;

  // New/optional detail fields. Show labelled placeholders until populated.
  type?: string | null;

  accreditation?: string | null;

  beds?: number | null;

  departments?: number | null;

  rating?: number | null;

  reviewCount?: number | null;

  opdHours?: string | null;

  specialities?: string[] | null;

  facilities?: string[] | null;

  createdAt?: string;

  updatedAt?: string;

  doctors?: HospitalDoctor[];

  surgeries?: HospitalSurgery[];
}


// Doctor information inside hospital
export interface HospitalDoctor {
  id: string;

  specialization: string;

  experienceYrs: number;

  consultationFee: number;

  qualification?: string | null;

  bio?: string | null;

  user?: {
    id: string;
    name: string;
    email?: string;
    image?: string | null;
  };
}


// Surgery information inside hospital
export interface HospitalSurgery {
  id: string;

  name: string;

  category: string;

  basePrice: number;

  description?: string | null;
}