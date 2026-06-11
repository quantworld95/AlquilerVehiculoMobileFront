import { Text, View } from 'react-native';
import { useMutation } from '@apollo/client/react';

import { AppHeader, Button, Screen } from '../../../shared/components';
import { useAuthStore } from '../../../store/auth.store';
import { useReservationDraftStore } from '../../../store/reservationDraft.store';
import {
  PREPARE_CHECKOUT_MUTATION,
  PrepareCheckoutMutationData,
} from '../graphql/reservations';
import { ReservationSummaryCard } from '../components/ReservationSummaryCard';

type CheckoutSummaryScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
    goBack: () => void;
    getParent: () => { navigate: (screen: string) => void } | undefined;
  };
};

export function CheckoutSummaryScreen({ navigation }: CheckoutSummaryScreenProps) {
  const user = useAuthStore((state) => state.user);
  const setPendingRedirect = useAuthStore((state) => state.setPendingRedirect);
  const search = useReservationDraftStore((state) => state.search);
  const vehicle = useReservationDraftStore((state) => state.selectedVehicle);
  const [prepareCheckout, { error, loading }] =
    useMutation<PrepareCheckoutMutationData>(PREPARE_CHECKOUT_MUTATION);

  async function handleContinue() {
    if (!user) {
      setPendingRedirect('CheckoutSummary');
      navigation.navigate('Login');
      return;
    }

    if (!search || !vehicle) {
      navigation.navigate('CustomerValidation');
      return;
    }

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
        return;
      }

      if (checkout.puedeContinuarPago) {
        navigation.navigate('Payment');
        return;
      }

      if (checkout.requiereCapturaDocumental) {
        navigation.navigate('CustomerValidation');
        return;
      }

      if (checkout.motivoBloqueo === 'PERFIL_CLIENTE_INCOMPLETO') {
        navigation.getParent()?.navigate('Perfil');
        return;
      }

      navigation.navigate('CustomerValidation');
    } catch {
      // El mensaje visible se renderiza abajo; no bloqueamos la UI con throw.
    }
  }

  return (
    <Screen
      className="px-0"
      contentClassName="pt-0"
      footer={
        <Button loading={loading} variant="action" onPress={handleContinue}>
          Continuar al pago
        </Button>
      }
    >
      <AppHeader title="Checkout" onBack={navigation.goBack} />

      <View className="px-6 py-6">
        <View className="gap-2">
          <Text className="text-3xl font-light text-primary">Confirma tu reserva</Text>
          <Text className="text-base text-muted">Revisa el resumen antes de continuar al pago.</Text>
        </View>

        <View className="mt-6">
          <ReservationSummaryCard />
        </View>

        {error ? (
          <View className="mt-4 rounded-2xl bg-red-50 p-4">
            <Text className="text-sm font-medium text-danger">No se pudo preparar el checkout</Text>
            <Text className="mt-1 text-sm text-muted">{error.message}</Text>
          </View>
        ) : null}
      </View>
    </Screen>
  );
}
