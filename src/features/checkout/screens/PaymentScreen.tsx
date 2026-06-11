import { useState } from 'react';
import { Text, View } from 'react-native';
import { CheckCircle, CreditCard } from 'lucide-react-native';
import { useMutation } from '@apollo/client/react';

import { AppHeader, Button, Card, Input, Screen } from '../../../shared/components';
import { useAuthStore } from '../../../store/auth.store';
import { useReservationDraftStore } from '../../../store/reservationDraft.store';
import { ReservationSummaryCard } from '../components/ReservationSummaryCard';
import {
  BackendReservation,
  PAY_AND_CONFIRM_RESERVATION_MUTATION,
} from '../graphql/reservations';

type PaymentScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
    goBack: () => void;
  };
};

export function PaymentScreen({ navigation }: PaymentScreenProps) {
  const [isPaying, setIsPaying] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [paymentId, setPaymentId] = useState<string | null>(null);
  const user = useAuthStore((state) => state.user);
  const setPendingRedirect = useAuthStore((state) => state.setPendingRedirect);
  const search = useReservationDraftStore((state) => state.search);
  const vehicle = useReservationDraftStore((state) => state.selectedVehicle);
  const setReservationId = useReservationDraftStore((state) => state.setReservationId);
  const [confirmPayment, { error }] = useMutation<{
    pagarYConfirmarReserva: BackendReservation;
  }>(PAY_AND_CONFIRM_RESERVATION_MUTATION);

  async function handlePayment() {
    if (!user) {
      setPendingRedirect('Payment');
      navigation.navigate('Login');
      return;
    }

    if (!search || !vehicle) {
      return;
    }

    setIsPaying(true);
    setPaymentError(null);
    try {
      const result = await confirmPayment({
        variables: {
          input: {
            clienteId: user.clienteId,
            vehiculoId: Number(vehicle.id),
            puntoRecogidaId: search.pickupPointId,
            puntoDevolucionId: search.returnPointId,
            fechaInicio: search.startDate,
            fechaFin: search.endDate,
            metodoPago: 'TARJETA',
            tarjetaToken: 'demo-card-token',
          },
        },
      });

      const reserva = result.data?.pagarYConfirmarReserva;
      if (reserva) {
        setReservationId(reserva.id);
        setPaymentId(reserva.facturaComprobanteId ?? `PAY-${reserva.pagoId ?? reserva.id}`);
      }
      setIsPaying(false);
      setPaymentComplete(true);
    } catch (mutationError) {
      setIsPaying(false);

      setPaymentError(
        mutationError instanceof Error
          ? mutationError.message
          : 'No se pudo confirmar el pago. Intenta nuevamente.',
      );
    }
  }

  if (paymentComplete) {
    return (
      <Screen
        scroll={false}
        className="px-6"
        contentClassName="items-center justify-center"
        footer={
          <Button variant="action" onPress={() => navigation.navigate('ContractSignature')}>
            Continuar a firma de contrato
          </Button>
        }
      >
        <View className="h-20 w-20 items-center justify-center rounded-full bg-green-50">
          <CheckCircle color="#16A34A" size={42} />
        </View>
        <Text className="mt-6 text-center text-2xl font-light text-primary">Pago confirmado</Text>
        <Text className="mt-2 text-center text-base text-muted">
          ID: #{paymentId ?? 'confirmado'}
        </Text>
        <Text className="mt-2 text-center text-sm text-muted">
          Tu pago ha sido procesado correctamente
        </Text>
      </Screen>
    );
  }

  return (
    <Screen
      className="px-0"
      contentClassName="pt-0"
      footer={
        <Button loading={isPaying} onPress={handlePayment}>
          {isPaying ? 'Procesando...' : 'Confirmar y pagar'}
        </Button>
      }
    >
      <AppHeader title="Pago" onBack={navigation.goBack} />

      <View className="px-6 py-6">
        <ReservationSummaryCard />

        <Card className="mt-6 gap-4 p-6">
          <View className="mb-1 flex-row items-center gap-2">
            <CreditCard color="#2563EB" size={22} />
            <Text className="text-sm font-medium text-text">Metodo de pago</Text>
          </View>

          <Input label="Numero de tarjeta" value="1234 5678 9012 3456" editable={false} />

          <View className="flex-row gap-3">
            <View className="flex-1">
              <Input label="Vencimiento" value="12/28" editable={false} />
            </View>
            <View className="flex-1">
              <Input label="CVV" value="123" editable={false} secureTextEntry />
            </View>
          </View>

          <Input label="Nombre en la tarjeta" value="Cliente Demo" editable={false} />
        </Card>

        <View className="mt-5 flex-row items-center gap-2">
          <CheckCircle color="#16A34A" size={16} />
          <Text className="text-xs text-muted">Pago seguro encriptado</Text>
        </View>

        {error || paymentError ? (
          <View className="mt-4 rounded-2xl bg-red-50 p-4">
            <Text className="text-sm font-medium text-danger">No se pudo confirmar el pago</Text>
            <Text className="mt-1 text-sm text-muted">{paymentError ?? error?.message}</Text>
          </View>
        ) : null}
      </View>
    </Screen>
  );
}
