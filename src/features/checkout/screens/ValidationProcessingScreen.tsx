import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useMutation } from '@apollo/client/react';
import { Shield } from 'lucide-react-native';

import { Button, Screen } from '../../../shared/components';
import { useAuthStore } from '../../../store/auth.store';
import { useReservationDraftStore } from '../../../store/reservationDraft.store';
import {
  PREPARE_CHECKOUT_MUTATION,
  PrepareCheckoutMutationData,
} from '../graphql/reservations';

type ValidationProcessingScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
  };
};

export function ValidationProcessingScreen({ navigation }: ValidationProcessingScreenProps) {
  const [message, setMessage] = useState('Estamos verificando tus documentos');
  const [validationError, setValidationError] = useState<string | null>(null);
  const user = useAuthStore((state) => state.user);
  const search = useReservationDraftStore((state) => state.search);
  const vehicle = useReservationDraftStore((state) => state.selectedVehicle);
  const [prepareCheckout, { loading }] =
    useMutation<PrepareCheckoutMutationData>(PREPARE_CHECKOUT_MUTATION);

  useEffect(() => {
    void validateDocuments();
    // Ejecutar solo al entrar en la pantalla.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function validateDocuments() {
    if (!user || !search || !vehicle) {
      setValidationError('No se encontraron los datos necesarios para validar la reserva.');
      return;
    }

    setValidationError(null);
    setMessage('Consultando documentos enviados...');

    try {
      const result = await prepareCheckout({
        variables: {
          input: {
            clienteId: user.clienteId,
            vehiculoId: Number(vehicle.id),
            puntoRecogidaId: search.pickupPointId,
            puntoDevolucionId: search.returnPointId,
            fechaInicio: search.startDate,
            fechaFin: search.endDate,
          },
        },
      });

      const checkout = result.data?.prepararCheckoutReserva;
      if (!checkout) {
        setValidationError('No se pudo obtener el estado de validacion.');
        return;
      }

      if (checkout.puedeContinuarPago) {
        setMessage('Documentos aprobados. Continuando al pago...');
        navigation.navigate('Payment');
        return;
      }

      setValidationError('Aun faltan documentos o la validacion sigue pendiente.');
    } catch (error) {
      setValidationError(
        error instanceof Error
          ? error.message
          : 'No se pudo validar la documentacion enviada.',
      );
    }
  }

  return (
    <Screen scroll={false} className="px-6" contentClassName="items-center justify-center">
      <View className="h-24 w-24 items-center justify-center rounded-full bg-blue-50">
        <Shield color="#2563EB" size={48} />
      </View>

      {loading ? <ActivityIndicator className="mt-6" color="#2563EB" size="large" /> : null}

      <Text className="mt-5 text-center text-2xl font-light text-primary">
        Validando documentos
      </Text>
      <Text className="mt-3 text-center text-base text-muted">{message}</Text>

      {validationError ? (
        <View className="mt-6 w-full rounded-2xl bg-red-50 p-4">
          <Text className="text-sm font-medium text-danger">Validacion pendiente</Text>
          <Text className="mt-1 text-sm text-muted">{validationError}</Text>
          <Button className="mt-4" size="md" variant="secondary" onPress={() => navigation.navigate('CustomerValidation')}>
            Revisar documentos
          </Button>
          <Button className="mt-3" size="md" onPress={validateDocuments}>
            Reintentar validacion
          </Button>
        </View>
      ) : (
        <Text className="mt-2 text-center text-sm text-muted">Esto tomara solo unos segundos...</Text>
      )}
    </Screen>
  );
}
