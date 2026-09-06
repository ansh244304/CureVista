// src/types/appointment.ts

export type AppointmentStatus =
  | "PENDING"
  | "CONFIRMED"
  | "CANCELLED"
  | "COMPLETED";


export interface Appointment {
  id: string;

  date: string;

  status: AppointmentStatus;

  notes?: string | null;

  reason?: string | null;

  appointmentFee: number;

  userId: string;

  doctorId: string;

  createdAt?: string;

  updatedAt?: string;

  doctor?: {
    id: string;

    specialization: string;

    consultationFee: number;

    user?: {
      id: string;

      name: string;

      image?: string | null;
    };

    hospital?: {
      id: string;

      name: string;

      city: string;
    };
  };

  user?: {
    id: string;

    name: string;

    email: string;

    phone?: string | null;
  };
}


// Data sent when creating appointment

export interface CreateAppointmentData {
  doctorId: string;

  date: string;

  reason?: string;

  notes?: string;
}


// Data sent when updating appointment

export interface UpdateAppointmentData {
  date?: string;

  status?: AppointmentStatus;

  reason?: string;

  notes?: string;
}