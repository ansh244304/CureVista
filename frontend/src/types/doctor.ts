// src/types/doctor.ts

export interface Doctor {
  rating: any;
  id: string;

  specialization: string;

  experienceYrs: number;

  bio?: string | null;

  consultationFee: number;

  qualification?: string | null;

  hospitalId: string;

  userId: string;

  createdAt?: string;

  updatedAt?: string;

  user?: {
    id: string;

    name: string;

    email: string;

    image?: string | null;
  };

  hospital?: {
    id: string;

    name: string;

    city: string;

    address?: string;
  };

  availability?: DoctorAvailability[];

  reviews?: DoctorReview[];
}


export interface DoctorAvailability {
  id: string;

  day: string;

  startTime: string;

  endTime: string;

  doctorId: string;
}


export interface DoctorReview {
  id: string;

  rating: number;

  comment?: string | null;

  verified: boolean;

  createdAt?: string;

  user?: {
    id: string;

    name: string;

    image?: string | null;
  };
}