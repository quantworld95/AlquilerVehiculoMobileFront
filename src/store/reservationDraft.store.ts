import { create } from 'zustand';

import { Vehicle } from '../types/vehicle';

type ReservationSearch = {
  pickupPoint: string;
  pickupPointId: number;
  returnPoint: string;
  returnPointId: number;
  startDate: string;
  endDate: string;
};

type ReservationDraftState = {
  search: ReservationSearch | null;
  selectedVehicle: Vehicle | null;
  reservationId: number | null;
  setSearch: (search: ReservationSearch) => void;
  setSelectedVehicle: (vehicle: Vehicle) => void;
  setReservationId: (reservationId: number) => void;
  clearDraft: () => void;
};

export const useReservationDraftStore = create<ReservationDraftState>((set) => ({
  search: null,
  selectedVehicle: null,
  reservationId: null,
  setSearch: (search) => set({ search }),
  setSelectedVehicle: (vehicle) => set({ selectedVehicle: vehicle }),
  setReservationId: (reservationId) => set({ reservationId }),
  clearDraft: () => set({ search: null, selectedVehicle: null, reservationId: null }),
}));
