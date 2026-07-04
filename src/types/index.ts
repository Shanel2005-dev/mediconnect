export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  city: string;
  photo: string;
  rating: number;
  reviewCount: number;
  price: number;
  bio: string;
  availabilities: Availability[];
  phone: string;
  email: string;
  address: string;
  languages: string[];
  experience: number;
}

export interface Availability {
  date: string;
  slots: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorPhoto: string;
  patientName: string;
  patientPhone: string;
  motif: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  price: number;
}

export interface Review {
  id: string;
  patientName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'patient' | 'doctor';
}
