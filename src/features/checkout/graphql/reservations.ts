import { gql } from '@apollo/client';

export const PREPARE_CHECKOUT_MUTATION = gql`
  mutation PrepareCheckout($input: PrepararCheckoutReservaInput!) {
    prepararCheckoutReserva(input: $input) {
      puedeContinuarPago
      motivoBloqueo
      camposPerfilFaltantes
      estadoValidacionDocumental
      requiereCapturaDocumental
      capturasRequeridas
      documentalUploadUrl
      clienteId
      vehiculoId
      puntoRecogidaId
      puntoDevolucionId
      fechaInicio
      fechaFin
      diasAlquiler
      montoBase
    }
  }
`;

export const CONFIRM_RESERVATION_PAYMENT_MUTATION = gql`
  mutation ConfirmReservationPayment($input: ConfirmarReservaPagoInput!) {
    confirmarReservaPorPago(input: $input) {
      id
      clienteId
      vehiculoId
      pagoId
      facturaComprobanteId
      contratoDocumentoId
      puntoRecogidaId
      puntoDevolucionId
      fechaInicio
      fechaFin
      estado
      firmaContratoEstado
      fechaFirmaContrato
      montoBase
      createdAt
      updatedAt
    }
  }
`;

export const PAY_AND_CONFIRM_RESERVATION_MUTATION = gql`
  mutation PayAndConfirmReservation($input: PagarYConfirmarReservaInput!) {
    pagarYConfirmarReserva(input: $input) {
      id
      clienteId
      vehiculoId
      pagoId
      facturaComprobanteId
      contratoDocumentoId
      puntoRecogidaId
      puntoDevolucionId
      fechaInicio
      fechaFin
      estado
      firmaContratoEstado
      fechaFirmaContrato
      montoBase
      createdAt
      updatedAt
    }
  }
`;

export const REGISTER_SIGNED_CONTRACT_MUTATION = gql`
  mutation RegisterSignedContract($input: RegistrarContratoFirmadoInput!) {
    registrarContratoFirmado(input: $input) {
      id
      estado
      firmaContratoEstado
      contratoDocumentoId
      fechaFirmaContrato
    }
  }
`;

export const REGISTER_SIGNED_CONTRACT_PDF_MUTATION = gql`
  mutation RegisterSignedContractPdf($input: RegistrarContratoPdfFirmadoInput!) {
    registrarContratoPdfFirmado(input: $input) {
      id
      estado
      firmaContratoEstado
      contratoDocumentoId
      fechaFirmaContrato
    }
  }
`;

export const UPLOAD_RESERVATION_DOCUMENT_MUTATION = gql`
  mutation UploadReservationDocument($input: SubirDocumentoReservaInput!) {
    subirDocumentoReserva(input: $input) {
      id
      documentId
      clienteId
      vehiculoId
      reservaId
      tipo
      filename
      contentType
      sizeBytes
      ipfsCid
      downloadUrl
      createdAt
    }
  }
`;

export const RESERVATION_DOCUMENTS_QUERY = gql`
  query ReservationDocuments($reservaId: Int!) {
    documentosReserva(reservaId: $reservaId) {
      id
      documentId
      reservaId
      tipo
      filename
      contentType
      ipfsCid
      downloadUrl
      createdAt
    }
  }
`;

export const RESERVATIONS_BY_CLIENT_QUERY = gql`
  query ReservationsByClient($clienteId: Int!) {
    reservasPorCliente(clienteId: $clienteId) {
      id
      clienteId
      vehiculoId
      pagoId
      facturaComprobanteId
      contratoDocumentoId
      puntoRecogidaId
      puntoDevolucionId
      fechaInicio
      fechaFin
      estado
      firmaContratoEstado
      fechaFirmaContrato
      montoBase
      createdAt
      updatedAt
    }
  }
`;

export type ReservationInputBase = {
  clienteId: number;
  vehiculoId: number;
  puntoRecogidaId: number;
  puntoDevolucionId: number;
  fechaInicio: string;
  fechaFin: string;
};

export type CheckoutReservation = {
  puedeContinuarPago: boolean;
  motivoBloqueo?: string | null;
  camposPerfilFaltantes: string[];
  estadoValidacionDocumental?: string | null;
  requiereCapturaDocumental: boolean;
  capturasRequeridas: string[];
  documentalUploadUrl?: string | null;
  clienteId: number;
  vehiculoId: number;
  puntoRecogidaId: number;
  puntoDevolucionId: number;
  fechaInicio: string;
  fechaFin: string;
  diasAlquiler: number;
  montoBase: number;
};

export type PrepareCheckoutMutationData = {
  prepararCheckoutReserva: CheckoutReservation;
};

export type BackendReservation = {
  id: number;
  clienteId: number;
  vehiculoId: number;
  pagoId?: number | null;
  facturaComprobanteId?: string | null;
  contratoDocumentoId?: string | null;
  puntoRecogidaId: number;
  puntoDevolucionId: number;
  fechaInicio: string;
  fechaFin: string;
  estado: string;
  firmaContratoEstado: string;
  fechaFirmaContrato?: string | null;
  montoBase: number;
  createdAt: string;
  updatedAt: string;
};

export type ReservationDocument = {
  id: string;
  documentId?: string | null;
  clienteId?: number | null;
  vehiculoId?: number | null;
  reservaId?: number | null;
  tipo: string;
  filename: string;
  contentType: string;
  sizeBytes: number;
  ipfsCid: string;
  downloadUrl: string;
  createdAt: string;
};

export type UploadReservationDocumentMutationData = {
  subirDocumentoReserva: ReservationDocument;
};

export type ReservationDocumentsQueryData = {
  documentosReserva: ReservationDocument[];
};

export type ReservationsByClientQueryData = {
  reservasPorCliente: BackendReservation[];
};
