import { Image, Text, View } from 'react-native';

import { Badge, Button, Card } from '../../../shared/components';
import { formatCurrency } from '../../../shared/utils';
import { Vehicle } from '../../../types/vehicle';

type VehicleCardProps = {
  vehicle: Vehicle;
  rentalDays: number;
  onReserve: () => void;
};

export function VehicleCard({ vehicle, rentalDays, onReserve }: VehicleCardProps) {
  const total = vehicle.pricePerDay * rentalDays;

  return (
    <Card className="overflow-hidden p-0">
      <View className="relative">
        <Image
          source={{ uri: vehicle.imageUrl }}
          className="h-44 w-full bg-slate-100"
          resizeMode="cover"
        />
        <View className="absolute right-3 top-3">
          <Badge label="Disponible" tone="success" />
        </View>
      </View>

      <View className="gap-4 p-4">
        <View className="gap-3">
          <View>
            <Text className="text-xl font-bold text-text">
              {vehicle.brand} {vehicle.model}
            </Text>
            <Text className="text-sm text-muted">
              {vehicle.year} · {vehicle.category}
            </Text>
          </View>

          <Text className="text-sm text-muted">
            {vehicle.passengers} pasajeros · {vehicle.bags} maletas · {vehicle.transmission}
          </Text>
        </View>

        <View className="flex-row items-end justify-between">
          <View>
            <Text className="text-2xl font-medium text-primary">
              {formatCurrency(vehicle.pricePerDay)}
              <Text className="text-sm text-muted">/dia</Text>
            </Text>
            <Text className="mt-1 text-xs text-muted">{formatCurrency(total)} total</Text>
          </View>

          <Button size="sm" variant="action" onPress={onReserve}>
            Ver
          </Button>
        </View>
      </View>
    </Card>
  );
}
