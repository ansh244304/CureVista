// src/types/surgery.ts

export interface Surgery {
  id: string;

  name: string;

  category: string;

  basePrice: number;

  description?: string | null;

  hospitalId: string;

  createdAt?: string;

  updatedAt?: string;

  hospital?: {
    id: string;

    name: string;

    city: string;

    address?: string;

    imageUrl?: string | null;

  };
}


// Used later for surgery comparison
export interface SurgeryComparison {
  id: string;

  surgeryId: string;

  hospitalId: string;

  price: number;

  hospital?: {
    id: string;

    name: string;

    city: string;

    address?: string;

    imageUrl?: string | null;

  };

  surgery?: {
    id: string;

    name: string;

    category: string;

  };
}