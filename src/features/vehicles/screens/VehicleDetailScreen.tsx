import { ReactNode } from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import {
  Briefcase,
  Calendar,
  CreditCard,
  FileText,
  Fuel,
  Gauge,
  MapPin,
  Palette,
  Shield,
  Users,
} from 'lucide-react-native';

import { AppHeader, Badge, Button, Screen } from '../../../shared/components';
import { calculateRentalDays, formatCurrency, formatDate } from '../../../shared/utils';
import { useAuthStore } from '../../../store/auth.store';
import { useReservationDraftStore } from '../../../store/reservationDraft.store';
import { mockVehicles } from '../data/mockVehicles';

type VehicleDetailScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
    goBack: () => void;
  };
};

export function VehicleDetailScreen({ navigation }: VehicleDetailScreenProps) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const setPendingRedirect = useAuthStore((state) => state.setPendingRedirect);
  const search = useReservationDraftStore((state) => state.search);
  const selectedVehicle = useReservationDraftStore((state) => state.selectedVehicle) ?? mockVehicles[0];
  const rentalDays = search ? calculateRentalDays(search.startDate, search.endDate) : 1;
  const total = selectedVehicle.pricePerDay * rentalDays;

  function handleContinue() {
    if (!isAuthenticated) {
      setPendingRedirect('CheckoutSummary');
      navigation.navigate('Login');
      return;
    }

    navigation.navigate('CheckoutSummary');
  }

  return (
    <Screen
      className="px-0"
      contentClassName="pt-0"
      footer={
        <Button onPress={handleContinue}>Continuar reserva</Button>
      }
    >
      <AppHeader onBack={navigation.goBack} />

      <View className="relative">
        <Image
          source={{ uri: selectedVehicle.imageUrl }}
          className="h-64 w-full bg-slate-100"
          resizeMode="cover"
        />
        <View className="absolute right-4 top-4">
          <Badge label="Disponible" tone="success" />
        </View>
      </View>

      <View className="gap-8 p-6">
        <View>
          <Text className="text-3xl font-light text-primary">
            {selectedVehicle.brand} {selectedVehicle.model}
          </Text>
          <Text className="mt-1 text-base text-muted">
            {selectedVehicle.year} · {selectedVehicle.category}
          </Text>

          <View className="mt-5 flex-row items-end gap-2">
            <Text className="text-4xl font-medium text-primary">
              {formatCurrency(selectedVehicle.pricePerDay)}
            </Text>
            <Text className="pb-1 text-base text-muted">/dia</Text>
          </View>
          <Text className="mt-1 text-sm text-muted">
            {formatCurrency(total)} total · {rentalDays} dias
          </Text>
        </View>

        <View>
          <Text className="mb-3 text-sm text-muted">Especificaciones</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-6">
              <SpecItem icon={<Users color="#2563EB" size={18} />} label="Pasajeros" value={`${selectedVehicle.passengers}`} />
              <SpecItem icon={<Briefcase color="#2563EB" size={18} />} label="Maletas" value={`${selectedVehicle.bags}`} />
              <SpecItem icon={<Gauge color="#2563EB" size={18} />} label="Transmision" value={selectedVehicle.transmission} />
              <SpecItem icon={<Fuel color="#2563EB" size={18} />} label="Combustible" value={selectedVehicle.fuel} />
              <SpecItem icon={<Palette color="#2563EB" size={18} />} label="Color" value={selectedVehicle.color} />
            </View>
          </ScrollView>
        </View>

        <View>
          <Text className="mb-4 text-sm text-muted">Detalles de la reserva</Text>
          <View className="gap-4">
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
          </View>
        </View>

        <View className="flex-row flex-wrap gap-4">
          <Benefit icon={<Shield color="#16A34A" size={16} />} label="Disponible" />
          <Benefit icon={<CreditCard color="#2563EB" size={16} />} label="Pago seguro" />
          <Benefit icon={<FileText color="#0B1F3A" size={16} />} label="Contrato digital" />
        </View>
      </View>
    </Screen>
  );
}

function SpecItem({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <View className="min-w-24 flex-row items-center gap-2">
      {icon}
      <View>
        <Text className="text-xs text-muted">{label}</Text>
        <Text className="text-sm text-text">{value}</Text>
      </View>
    </View>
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

function Benefit({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <View className="flex-row items-center gap-2">
      {icon}
      <Text className="text-xs text-muted">{label}</Text>
    </View>
  );
}
