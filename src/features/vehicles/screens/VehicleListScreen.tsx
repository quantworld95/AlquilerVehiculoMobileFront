import { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { ArrowUpDown, Edit, SlidersHorizontal } from 'lucide-react-native';
import { useQuery } from '@apollo/client/react';

import { Button, ErrorState, LoadingState, Screen } from '../../../shared/components';
import { calculateRentalDays, formatDate } from '../../../shared/utils';
import { useReservationDraftStore } from '../../../store/reservationDraft.store';
import { CategoryChips } from '../components/CategoryChips';
import { VehicleCard } from '../components/VehicleCard';
import { mockVehicles } from '../data/mockVehicles';
import {
  mapBackendVehiclesToMobile,
  VEHICLES_QUERY,
  VehiclesQueryData,
} from '../graphql/vehicles';

type VehicleListScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
  };
};

export function VehicleListScreen({ navigation }: VehicleListScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const search = useReservationDraftStore((state) => state.search);
  const setSelectedVehicle = useReservationDraftStore((state) => state.setSelectedVehicle);
  const { data, error, loading, refetch } = useQuery<VehiclesQueryData>(VEHICLES_QUERY, {
    fetchPolicy: 'network-only',
    skip: !search,
    variables: search
      ? {
          input: {
            puntoRecogidaId: search.pickupPointId,
            puntoDevolucionId: search.returnPointId,
            fechaInicio: search.startDate,
            fechaFin: search.endDate,
          },
        }
      : undefined,
  });

  const rentalDays = search ? calculateRentalDays(search.startDate, search.endDate) : 1;
  const sourceVehicles = useMemo(() => mapBackendVehiclesToMobile(data), [data]);

  const vehicles = useMemo(() => {
    if (selectedCategory === 'Todos') {
      return sourceVehicles;
    }

    return sourceVehicles.filter((vehicle) => vehicle.category === selectedCategory);
  }, [selectedCategory, sourceVehicles]);

  return (
    <Screen className="px-0" contentClassName="pt-0">
      {search ? (
        <View className="flex-row items-center justify-between gap-3 bg-white px-4 py-3">
          <View className="flex-1">
            <Text className="text-sm text-text" numberOfLines={1}>
              {search.pickupPoint} → {search.returnPoint}
            </Text>
            <Text className="mt-1 text-xs text-muted">
              {formatDate(search.startDate)} - {formatDate(search.endDate)} · {rentalDays} dias
            </Text>
          </View>
          <Pressable
            className="h-10 w-10 items-center justify-center rounded-xl"
            onPress={() => navigation.navigate('MainTabs')}
          >
            <Edit color="#2563EB" size={18} />
          </Pressable>
        </View>
      ) : null}

      <View className="border-y border-slate-100 bg-white px-4 py-3">
        <CategoryChips selected={selectedCategory} onSelect={setSelectedCategory} />
      </View>

      <View className="flex-row gap-3 px-4 py-3">
        <Button
          className="flex-1"
          leftIcon={<SlidersHorizontal color="#0B1F3A" size={16} />}
          size="sm"
          variant="secondary"
        >
          Filtrar
        </Button>
        <Button
          className="flex-1"
          leftIcon={<ArrowUpDown color="#0B1F3A" size={16} />}
          size="sm"
          variant="secondary"
        >
          Ordenar
        </Button>
      </View>

      <View className="gap-4 px-4 pb-4">
        {loading ? <LoadingState label="Cargando vehiculos..." /> : null}
        {error ? (
          <ErrorState
            title="No se pudo conectar con el backend"
            description="Se muestran vehiculos demo mientras revisamos la conexion."
            actionLabel="Reintentar"
            onAction={() => {
              void refetch();
            }}
          />
        ) : null}
        {!error && !loading && data?.vehiculosDisponibles?.length ? (
          <Text className="text-xs text-success">Datos cargados desde backend</Text>
        ) : null}
        {error && mockVehicles.length ? (
          <Text className="text-xs text-muted">Fallback demo activo</Text>
        ) : null}
        <Text className="text-sm text-muted">{vehicles.length} vehiculos disponibles</Text>
        {vehicles.map((vehicle) => (
          <VehicleCard
            key={vehicle.id}
            rentalDays={rentalDays}
            vehicle={vehicle}
            onReserve={() => {
              setSelectedVehicle(vehicle);
              navigation.navigate('VehicleDetail');
            }}
          />
        ))}
      </View>
    </Screen>
  );
}
