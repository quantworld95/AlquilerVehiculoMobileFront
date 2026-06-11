import { ReactNode, useState } from 'react';
import { Image, Text, View } from 'react-native';
import { Calendar, CheckCircle, CreditCard, FileText, MapPin } from 'lucide-react-native';

import { Button, Card, Screen } from '../../../shared/components';
import { calculateRentalDays, formatCurrency, formatDate } from '../../../shared/utils';
import { useReservationDraftStore } from '../../../store/reservationDraft.store';

type ReservationSuccessScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
    getParent: () => { navigate: (screen: string) => void } | undefined;
  };
};

export function ReservationSuccessScreen({ navigation }: ReservationSuccessScreenProps) {
  const [fallbackReservationId] = useState(() => `RES-${Date.now().toString().slice(-8)}`);
  const vehicle = useReservationDraftStore((state) => state.selectedVehicle);
  const search = useReservationDraftStore((state) => state.search);
  const reservationId = useReservationDraftStore((state) => state.reservationId);
  const rentalDays = search ? calculateRentalDays(search.startDate, search.endDate) : 3;
  const amount = vehicle ? vehicle.pricePerDay * rentalDays : 0;

  function handleGoToReservations() {
    navigation.getParent()?.navigate('Reservas');
  }

  return (
    <Screen
      className="px-0"
      contentClassName="pt-0"
      footer={
        <View className="gap-3">
          <Button variant="action" onPress={handleGoToReservations}>
            Ver mis reservas
          </Button>
          <Button variant="secondary" onPress={() => navigation.navigate('SearchReservation')}>
            Volver al inicio
          </Button>
        </View>
      }
    >
      <View className="items-center bg-white px-6 pb-8 pt-12">
        <View className="h-20 w-20 items-center justify-center rounded-full bg-green-50">
          <CheckCircle color="#16A34A" size={42} />
        </View>
        <Text className="mt-4 text-center text-2xl font-light text-primary">Reserva confirmada</Text>
        <Text className="mt-2 text-center text-base text-muted">
          #{reservationId ? `RES-${reservationId}` : fallbackReservationId}
        </Text>
      </View>

      <View className="gap-4 px-6 py-6">
        {vehicle ? (
          <Card className="p-4">
            <View className="flex-row gap-4">
              <Image
                source={{ uri: vehicle.imageUrl }}
                className="h-24 w-24 rounded-xl bg-slate-100"
                resizeMode="cover"
              />
              <View className="flex-1">
                <Text className="font-medium text-text">
                  {vehicle.brand} {vehicle.model}
                </Text>
                <Text className="mt-1 text-sm text-muted">
                  {vehicle.year} · {vehicle.category}
                </Text>
                <Text className="mt-2 text-lg font-medium text-primary">{formatCurrency(amount)}</Text>
              </View>
            </View>
          </Card>
        ) : null}

        <Card className="gap-4 p-4">
          <DetailRow
            icon={<MapPin color="#2563EB" size={18} />}
            label="Entrega"
            value={search?.pickupPoint ?? 'Aeropuerto Internacional'}
          />
          <DetailRow
            icon={<MapPin color="#2563EB" size={18} />}
            label="Devolucion"
            value={search?.returnPoint ?? 'Centro Ciudad'}
          />
          <View className="h-px bg-slate-100" />
          <DetailRow
            icon={<Calendar color="#2563EB" size={18} />}
            label="Periodo"
            value={
              search
                ? `${formatDate(search.startDate)} - ${formatDate(search.endDate)} (${rentalDays} dias)`
                : '10 Jun - 13 Jun, 2026 (3 dias)'
            }
          />
        </Card>

        <Card className="gap-4 p-4">
          <StatusRow icon={<CreditCard color="#16A34A" size={18} />} label="Pago" value="Confirmado" />
          <StatusRow icon={<FileText color="#16A34A" size={18} />} label="Contrato" value="Firmado" />
        </Card>

        <View className="rounded-2xl bg-blue-50 p-4">
          <Text className="text-sm font-medium text-primary">Proximos pasos</Text>
          <Text className="mt-2 text-sm leading-6 text-muted">
            Presentate en el punto de entrega en la fecha indicada con tu licencia vigente y
            documento de identidad.
          </Text>
        </View>
      </View>
    </Screen>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <View className="flex-row items-start gap-3">
      {icon}
      <View className="flex-1">
        <Text className="text-xs text-muted">{label}</Text>
        <Text className="text-sm text-text">{value}</Text>
      </View>
    </View>
  );
}

function StatusRow({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <View className="flex-row items-center justify-between gap-3">
      <View className="flex-row items-center gap-2">
        {icon}
        <Text className="text-sm text-text">{label}</Text>
      </View>
      <View className="rounded-full bg-green-50 px-3 py-1">
        <Text className="text-xs font-medium text-success">{value}</Text>
      </View>
    </View>
  );
}
