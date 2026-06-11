import { Text, View } from 'react-native';

import { Card } from '../../../shared/components';
import { calculateRentalDays, formatCurrency } from '../../../shared/utils';
import { useReservationDraftStore } from '../../../store/reservationDraft.store';

export function ReservationSummaryCard() {
  const search = useReservationDraftStore((state) => state.search);
  const vehicle = useReservationDraftStore((state) => state.selectedVehicle);
  const rentalDays = search ? calculateRentalDays(search.startDate, search.endDate) : 1;
  const amount = vehicle ? vehicle.pricePerDay * rentalDays : 0;

  return (
    <Card className="gap-3">
      <Text className="text-lg font-bold text-primary">Resumen de reserva</Text>
      <View className="gap-2">
        <Text className="text-sm text-muted">Vehiculo</Text>
        <Text className="font-semibold text-text">
          {vehicle ? `${vehicle.brand} ${vehicle.model}` : 'Vehiculo no seleccionado'}
        </Text>
      </View>
      <View className="flex-row justify-between">
        <Text className="text-muted">Dias</Text>
        <Text className="font-semibold text-text">{rentalDays}</Text>
      </View>
      <View className="flex-row justify-between">
        <Text className="text-muted">Monto base</Text>
        <Text className="font-bold text-action">{formatCurrency(amount)}</Text>
      </View>
    </Card>
  );
}
