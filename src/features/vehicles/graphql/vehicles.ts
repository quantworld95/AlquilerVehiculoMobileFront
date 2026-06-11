import { gql } from '@apollo/client';

import { Vehicle, VehicleCategory } from '../../../types/vehicle';
import { mockVehicles } from '../data/mockVehicles';

export const VEHICLES_QUERY = gql`
  query Vehicles($input: BuscarVehiculosDisponiblesInput!) {
    vehiculosDisponibles(input: $input) {
      id
      marca
      modelo
      anio
      color
      imagenUrl
      precioDia
      estado
      categoriaId
    }
    categoriasVehiculo {
      id
      nombre
      activo
    }
  }
`;

export type BackendVehicle = {
  id: number;
  marca: string;
  modelo: string;
  anio: number;
  color: string;
  imagenUrl?: string | null;
  precioDia: number;
  estado: string;
  categoriaId: number;
};

export type BackendVehicleCategory = {
  id: number;
  nombre: string;
  activo: boolean;
};

export type VehiclesQueryData = {
  vehiculosDisponibles: BackendVehicle[];
  categoriasVehiculo: BackendVehicleCategory[];
};

const validCategories: VehicleCategory[] = [
  'Economico',
  'Compacto',
  'Sedan',
  'SUV',
  'Camioneta',
  'Pickup',
  'Minivan',
  'Lujo',
];

const categoryDefaults: Record<VehicleCategory, Pick<Vehicle, 'passengers' | 'bags' | 'transmission' | 'fuel'>> = {
  Economico: { passengers: 4, bags: 1, transmission: 'Manual', fuel: 'Gasolina' },
  Compacto: { passengers: 5, bags: 2, transmission: 'Automatico', fuel: 'Gasolina' },
  Sedan: { passengers: 5, bags: 2, transmission: 'Automatico', fuel: 'Gasolina' },
  SUV: { passengers: 5, bags: 3, transmission: 'Automatico', fuel: 'Gasolina' },
  Camioneta: { passengers: 5, bags: 4, transmission: 'Automatico', fuel: 'Diesel' },
  Pickup: { passengers: 5, bags: 4, transmission: 'Manual', fuel: 'Diesel' },
  Minivan: { passengers: 7, bags: 4, transmission: 'Automatico', fuel: 'Gasolina' },
  Lujo: { passengers: 5, bags: 2, transmission: 'Automatico', fuel: 'Gasolina' },
};

export function mapBackendVehiclesToMobile(data?: VehiclesQueryData): Vehicle[] {
  if (!data) {
    return mockVehicles;
  }

  const categoriesById = new Map(
    data.categoriasVehiculo
      .filter((category) => category.activo)
      .map((category) => [category.id, normalizeCategory(category.nombre)]),
  );

  return data.vehiculosDisponibles.map((vehicle, index) => {
    const category = categoriesById.get(vehicle.categoriaId) ?? 'Sedan';
    const fallbackVehicle = mockVehicles[index % mockVehicles.length];
    const defaults = categoryDefaults[category];

    return {
      id: String(vehicle.id),
      brand: vehicle.marca,
      model: vehicle.modelo,
      year: vehicle.anio,
      color: vehicle.color,
      imageUrl: normalizeImageUrl(vehicle.imagenUrl, fallbackVehicle.imageUrl),
      pricePerDay: vehicle.precioDia,
      category,
      ...defaults,
    };
  });
}

function normalizeCategory(categoryName: string): VehicleCategory {
  const normalized = validCategories.find(
    (category) => category.toLowerCase() === categoryName.trim().toLowerCase(),
  );

  return normalized ?? 'Sedan';
}

function normalizeImageUrl(imageUrl: string | null | undefined, fallback: string): string {
  if (!imageUrl || imageUrl.includes('example.com')) {
    return fallback;
  }

  return imageUrl;
}
