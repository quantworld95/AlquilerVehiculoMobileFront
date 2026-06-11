import { ReactNode } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { Calendar, CreditCard, FileText, Mail, MapPin, Phone } from 'lucide-react-native';

import { AppHeader, Card, Screen } from '../../../shared/components';
import { calculateRentalDays, formatCurrency, formatDate } from '../../../shared/utils';
import { useReservationDraftStore } from '../../../store/reservationDraft.store';

type ReservationDetailScreenProps = {
  navigation: {
    goBack: () => void;
  };
};

export function ReservationDetailScreen({ navigation }: ReservationDetailScreenProps) {
  const vehicle = useReservationDraftStore((state) => state.selectedVehicle);
  const search = useReservationDraftStore((state) => state.search);
  const rentalDays = search ? calculateRentalDays(search.startDate, search.endDate) : 3;
  const amount = vehicle ? vehicle.pricePerDay * rentalDays : 0;

  return (
    <Screen className="px-0" contentClassName="pt-0">
      <AppHeader title="Detalle de reserva" onBack={navigation.goBack} />

      <View className="gap-4 px-6 py-6">
        <View className="items-center rounded-2xl bg-green-50 p-4">
          <Text className="text-sm font-medium text-success">Lista para entrega</Text>
          <Text className="mt-1 text-xs text-muted">RES-0001</Text>
        </View>

        <Card className="p-4">
          <Text className="mb-3 text-sm text-muted">Vehiculo</Text>
          <View className="flex-row gap-4">
            {vehicle ? (
              <Image
                source={{ uri: vehicle.imageUrl }}
                className="h-24 w-24 rounded-xl bg-slate-100"
                resizeMode="cover"
              />
            ) : (
              <View className="h-24 w-24 rounded-xl bg-slate-100" />
            )}
            <View className="flex-1">
              <Text className="font-medium text-text">
                {vehicle ? `${vehicle.brand} ${vehicle.model}` : 'Vehiculo demo'}
              </Text>
              <Text className="mt-1 text-sm text-muted">
                {vehicle ? `${vehicle.year} · ${vehicle.category}` : 'Reserva demo'}
              </Text>
              <Text className="mt-2 text-lg font-medium text-primary">{formatCurrency(amount)}</Text>
              <Text className="text-xs text-muted">{rentalDays} dias</Text>
            </View>
          </View>
        </Card>

        <Card className="gap-4 p-4">
          <Text className="text-sm text-muted">Detalles</Text>
          <DetailRow
            icon={<MapPin color="#2563EB" size={18} />}
            label="Punto de entrega"
            value={search?.pickupPoint ?? 'Aeropuerto Internacional'}
          />
          <DetailRow
            icon={<MapPin color="#2563EB" size={18} />}
            label="Punto de devolucion"
            value={search?.returnPoint ?? 'Centro Ciudad'}
          />
          <View className="h-px bg-slate-100" />
          <DetailRow
            icon={<Calendar color="#2563EB" size={18} />}
            label="Entrega"
            value={search ? formatDate(search.startDate) : '10 Jun, 2026 - 10:00 AM'}
          />
          <DetailRow
            icon={<Calendar color="#2563EB" size={18} />}
            label="Devolucion"
            value={search ? formatDate(search.endDate) : '13 Jun, 2026 - 10:00 AM'}
          />
        </Card>

        <Card className="gap-4 p-4">
          <StatusRow icon={<CreditCard color="#16A34A" size={18} />} label="Pago" value="Confirmado" />
          <StatusRow icon={<FileText color="#16A34A" size={18} />} label="Contrato" value="Firmado" />
        </Card>

        <Card className="gap-2 p-4">
          <Text className="mb-2 text-sm text-muted">Necesitas ayuda?</Text>
          <SupportRow icon={<Phone color="#2563EB" size={18} />} label="Llamar a soporte" />
          <SupportRow icon={<Mail color="#2563EB" size={18} />} label="Enviar correo" />
        </Card>
      </View>
    </Screen>
  );
}

function DetailRow({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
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
    <View className="flex-row items-center justify-between">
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

function SupportRow({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <Pressable className="flex-row items-center gap-3 rounded-xl p-3">
      {icon}
      <Text className="flex-1 text-sm text-text">{label}</Text>
    </Pressable>
  );
}
