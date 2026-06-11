export type VehicleCategory =
  | 'Economico'
  | 'Compacto'
  | 'Sedan'
  | 'SUV'
  | 'Camioneta'
  | 'Pickup'
  | 'Minivan'
  | 'Lujo';

export type Transmission = 'Automatico' | 'Manual';

export type Vehicle = {
  id: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  imageUrl: string;
  pricePerDay: number;
  category: VehicleCategory;
  passengers: number;
  bags: number;
  transmission: Transmission;
  fuel: string;
};
