import { Vehicle } from './vehicle';

export type ReservationStatus = 'Pendiente' | 'Confirmada' | 'Lista para entrega' | 'Cancelada' | 'Vencida';

export type SignatureStatus = 'Pendiente firma' | 'Firmado' | 'Escalado admin';

export type Reservation = {
  id: string;
  vehicle: Vehicle;
  pickupPoint: string;
  returnPoint: string;
  startDate: string;
  endDate: string;
  amount: number;
  status: ReservationStatus;
  signatureStatus: SignatureStatus;
};
