import { Pressable, Text, View } from 'react-native';
import { Calendar, ChevronRight, MapPin } from 'lucide-react-native';
import { useQuery } from '@apollo/client/react';

import { Badge, Card, EmptyState, ErrorState, LoadingState, Screen } from '../../../shared/components';
import { calculateRentalDays, formatCurrency, formatDate } from '../../../shared/utils';
import { useAuthStore } from '../../../store/auth.store';
import {
  BackendReservation,
  RESERVATIONS_BY_CLIENT_QUERY,
  ReservationsByClientQueryData,
} from '../../checkout/graphql/reservations';

type MyReservationsScreenProps = {
  navigation: {
    navigate: (screen: string, params?: unknown) => void;
  };
};

export function MyReservationsScreen({ navigation }: MyReservationsScreenProps) {
  const user = useAuthStore((state) => state.user);
  const { data, error, loading, refetch } = useQuery<ReservationsByClientQueryData>(
    RESERVATIONS_BY_CLIENT_QUERY,
    {
      fetchPolicy: 'network-only',
      skip: !user,
      variables: user ? { clienteId: user.clienteId } : undefined,
    },
  );
  const reservations = data?.reservasPorCliente ?? [];

  if (!user) {
    return (
      <Screen className="px-0" contentClassName="pt-0">
        <View className="bg-white p-6">
          <Text className="text-2xl font-light text-primary">Mis reservas</Text>
          <Text className="mt-1 text-sm text-muted">Inicia sesion para consultar tus reservas.</Text>
        </View>

        <View className="flex-1 justify-center px-6">
          <EmptyState
            title="Acceso requerido"
            description="Tus reservas son informacion personal. Entra a Perfil para iniciar sesion o crear cuenta."
            actionLabel="Ir a Perfil"
            onAction={() => navigation.navigate('Perfil')}
          />
        </View>
      </Screen>
    );
  }

  return (
    <Screen className="px-0" contentClassName="pt-0">
      <View className="bg-white p-6">
        <Text className="text-2xl font-light text-primary">Mis reservas</Text>
        <Text className="mt-1 text-sm text-muted">
          Cliente #{user.clienteId} · {reservations.length} reserva{reservations.length === 1 ? '' : 's'}
        </Text>
      </View>

      {loading ? (
        <View className="px-6 py-6">
          <LoadingState label="Cargando tus reservas..." />
        </View>
      ) : null}

      {error ? (
        <View className="px-6 py-6">
          <ErrorState
            title="No se pudieron cargar tus reservas"
            description={error.message}
            actionLabel="Reintentar"
            onAction={() => {
              void refetch();
            }}
          />
        </View>
      ) : null}

      {!loading && !error && reservations.length ? (
        <View className="gap-4 px-6 py-6">
          {reservations.map((reservation) => (
            <ReservationCard
              key={reservation.id}
              reservation={reservation}
              onPress={() => navigation.navigate('Inicio', { screen: 'ReservationDetail' })}
            />
          ))}
        </View>
      ) : (
        !loading && !error ? (
          <View className="flex-1 justify-center px-6">
            <EmptyState
              title="Aun no tienes reservas"
              description="Explora nuestros vehiculos y crea tu primera reserva."
              actionLabel="Reservar un auto"
              onAction={() => navigation.navigate('Inicio')}
            />
          </View>
        ) : null
      )}
    </Screen>
  );
}

function ReservationCard({
  reservation,
  onPress,
}: {
  reservation: BackendReservation;
  onPress: () => void;
}) {
  const rentalDays = calculateRentalDays(reservation.fechaInicio, reservation.fechaFin);

  return (
    <Pressable onPress={onPress}>
      <Card className="gap-4 p-4">
        <View className="flex-row gap-4">
          <View className="h-20 w-20 items-center justify-center rounded-xl bg-blue-50">
            <Text className="text-xs font-medium text-action">#{reservation.vehiculoId}</Text>
          </View>
          <View className="flex-1">
            <Text className="text-sm font-medium text-text" numberOfLines={1}>
              Vehiculo #{reservation.vehiculoId}
            </Text>
            <Text className="mt-1 text-xs text-muted">RES-{String(reservation.id).padStart(4, '0')}</Text>
            <View className="mt-2">
              <Badge label={formatReservationStatus(reservation.estado)} tone="success" />
            </View>
          </View>
          <ChevronRight color="#9CA3AF" size={22} />
        </View>

        <View className="gap-2">
          <View className="flex-row items-center gap-2">
            <Calendar color="#6B7280" size={16} />
            <Text className="text-xs text-muted">
              {formatDate(reservation.fechaInicio)} - {formatDate(reservation.fechaFin)} ({rentalDays} dias)
            </Text>
          </View>
          <View className="flex-row items-center gap-2">
            <MapPin color="#6B7280" size={16} />
            <Text className="text-xs text-muted">
              Punto #{reservation.puntoRecogidaId} {'->'} Punto #{reservation.puntoDevolucionId}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center justify-between border-t border-slate-100 pt-3">
          <Text className="text-xs text-muted">Monto total</Text>
          <Text className="text-base font-medium text-primary">{formatCurrency(reservation.montoBase)}</Text>
        </View>
      </Card>
    </Pressable>
  );
}

function formatReservationStatus(status: string): string {
  if (status === 'LISTA_PARA_ENTREGA') {
    return 'Lista para entrega';
  }

  if (status === 'CONFIRMADA') {
    return 'Confirmada';
  }

  if (status === 'PENDIENTE') {
    return 'Pendiente';
  }

  return status;
}
