import { gql } from '@apollo/client';

export const DELIVERY_POINTS_QUERY = gql`
  query DeliveryPoints {
    puntosEntrega {
      id
      nombre
      tipo
      direccion
      ciudad
      estado
    }
  }
`;

export type DeliveryPoint = {
  id: number;
  nombre: string;
  tipo: string;
  direccion: string;
  ciudad: string;
  estado: string;
};

export type DeliveryPointsQueryData = {
  puntosEntrega: DeliveryPoint[];
};
