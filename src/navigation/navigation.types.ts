export type RootStackParamList = {
  Welcome: undefined;
  MainTabs: undefined;
};

export type HomeStackParamList = {
  SearchReservation: undefined;
  VehicleList: undefined;
  VehicleDetail: undefined;
  Login: undefined;
  Register: undefined;
  CheckoutSummary: undefined;
  CustomerValidation: undefined;
  IdentityCapture: {
    documentType: 'selfie' | 'ci-front' | 'ci-back' | 'license-front' | 'license-back';
  };
  ValidationProcessing: undefined;
  ValidationSuccess: undefined;
  Payment: undefined;
  ContractSignature: undefined;
  ReservationSuccess: undefined;
  ReservationDetail: undefined;
};

export type MainTabParamList = {
  Inicio: undefined;
  Reservas: undefined;
  Perfil: undefined;
};
