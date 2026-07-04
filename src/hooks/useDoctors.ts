import { useQuery } from '@tanstack/react-query';
import { getDoctors, getDoctorById } from '../api/doctors';

export const useDoctors = (filters?: { specialty?: string; city?: string }) =>
  useQuery({
    queryKey: ['doctors', filters],
    queryFn: () => getDoctors(filters),
  });

export const useDoctor = (id: string) =>
  useQuery({
    queryKey: ['doctor', id],
    queryFn: () => getDoctorById(id),
    enabled: !!id,
  });
