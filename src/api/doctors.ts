import { mockDoctors, mockReviews } from '../data/mock';
import type { Doctor, Review } from '../types';

export const getDoctors = async (filters?: { specialty?: string; city?: string }): Promise<Doctor[]> => {
  await new Promise((r) => setTimeout(r, 300));
  let doctors = [...mockDoctors];
  if (filters?.specialty) doctors = doctors.filter((d) => d.specialty === filters.specialty);
  if (filters?.city) doctors = doctors.filter((d) => d.city === filters.city);
  return doctors;
};

export const getDoctorById = async (id: string): Promise<Doctor | undefined> => {
  await new Promise((r) => setTimeout(r, 200));
  return mockDoctors.find((d) => d.id === id);
};

export const getDoctorReviews = async (doctorId: string): Promise<Review[]> => {
  await new Promise((r) => setTimeout(r, 200));
  return mockReviews[doctorId] || [];
};
