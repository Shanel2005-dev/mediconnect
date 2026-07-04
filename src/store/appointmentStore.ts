import { create } from 'zustand';
import type { Appointment } from '../types';
import { mockAppointments } from '../data/mock';

interface AppointmentState {
  appointments: Appointment[];
  pendingBooking: Partial<Appointment> | null;
  setPendingBooking: (booking: Partial<Appointment>) => void;
  addAppointment: (appointment: Appointment) => void;
  cancelAppointment: (id: string) => void;
}

export const useAppointmentStore = create<AppointmentState>((set) => ({
  appointments: mockAppointments,
  pendingBooking: null,
  setPendingBooking: (booking) => set({ pendingBooking: booking }),
  addAppointment: (appointment) =>
    set((state) => ({ appointments: [appointment, ...state.appointments] })),
  cancelAppointment: (id) =>
    set((state) => ({
      appointments: state.appointments.map((a) =>
        a.id === id ? { ...a, status: 'cancelled' as const } : a
      ),
    })),
}));
