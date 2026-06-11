import { ReactNode, useEffect, useMemo, useState } from 'react';
import { FlatList, Modal, Platform, Pressable, Text, View } from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { useQuery } from '@apollo/client/react';
import { Calendar, ChevronDown, MapPin, X } from 'lucide-react-native';

import { Button, Card, ErrorState, LoadingState, Screen } from '../../../shared/components';
import { formatDate } from '../../../shared/utils';
import { useReservationDraftStore } from '../../../store/reservationDraft.store';
import {
  DELIVERY_POINTS_QUERY,
  DeliveryPoint,
  DeliveryPointsQueryData,
} from '../graphql/deliveryPoints';

type SearchReservationScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
  };
};

export function SearchReservationScreen({ navigation }: SearchReservationScreenProps) {
  const [sameLocation, setSameLocation] = useState(false);
  const [pickupPoint, setPickupPoint] = useState<DeliveryPoint | null>(null);
  const [returnPoint, setReturnPoint] = useState<DeliveryPoint | null>(null);
  const [selector, setSelector] = useState<'pickup' | 'return' | null>(null);
  const [startDate, setStartDate] = useState(() => new Date('2026-06-10T10:00:00.000Z'));
  const [endDate, setEndDate] = useState(() => new Date('2026-06-13T10:00:00.000Z'));
  const [activePicker, setActivePicker] = useState<{
    field: 'start' | 'end';
    mode: 'date' | 'time';
  } | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const setSearch = useReservationDraftStore((state) => state.setSearch);
  const { data, error, loading, refetch } = useQuery<DeliveryPointsQueryData>(DELIVERY_POINTS_QUERY);

  const deliveryPoints = useMemo(
    () => data?.puntosEntrega.filter((point) => point.estado === 'ACTIVO') ?? [],
    [data],
  );

  useEffect(() => {
    if (!deliveryPoints.length || pickupPoint) {
      return;
    }

    const defaultPickup = deliveryPoints[0];
    const defaultReturn =
      deliveryPoints.find((point) => point.nombre.includes('Plaza 24')) ??
      deliveryPoints[1] ??
      defaultPickup;

    setPickupPoint(defaultPickup);
    setReturnPoint(defaultReturn);
  }, [deliveryPoints, pickupPoint]);

  function handleSearch() {
    if (!pickupPoint || !returnPoint) {
      setValidationError('Selecciona lugar de recogida y devolucion.');
      return;
    }

    if (endDate <= startDate) {
      setValidationError('La fecha de devolucion debe ser posterior a la recogida.');
      return;
    }

    setValidationError(null);
    setSearch({
      pickupPoint: pickupPoint.nombre,
      pickupPointId: pickupPoint.id,
      returnPoint: sameLocation ? pickupPoint.nombre : returnPoint.nombre,
      returnPointId: sameLocation ? pickupPoint.id : returnPoint.id,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
    });

    navigation.navigate('VehicleList');
  }

  function handleSelectPoint(point: DeliveryPoint) {
    if (selector === 'pickup') {
      setPickupPoint(point);
      if (sameLocation) {
        setReturnPoint(point);
      }
    }

    if (selector === 'return') {
      setReturnPoint(point);
    }

    setSelector(null);
  }

  function handleDatePickerChange(event: DateTimePickerEvent, selectedDate?: Date) {
    if (!activePicker) {
      return;
    }

    if (event.type === 'dismissed') {
      setActivePicker(null);
      return;
    }

    if (!selectedDate) {
      return;
    }

    const currentDate = activePicker.field === 'start' ? startDate : endDate;
    const nextDate = new Date(currentDate);

    if (activePicker.mode === 'date') {
      nextDate.setFullYear(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
      setDateValue(activePicker.field, nextDate);

      if (Platform.OS === 'android') {
        setActivePicker({ field: activePicker.field, mode: 'time' });
        return;
      }
    } else {
      nextDate.setHours(selectedDate.getHours(), selectedDate.getMinutes(), 0, 0);
      setDateValue(activePicker.field, nextDate);
    }

    setActivePicker(null);
  }

  function setDateValue(field: 'start' | 'end', value: Date) {
    if (field === 'start') {
      setStartDate(value);
      if (endDate <= value) {
        const nextEndDate = new Date(value);
        nextEndDate.setDate(nextEndDate.getDate() + 1);
        setEndDate(nextEndDate);
      }
      return;
    }

    setEndDate(value);
  }

  return (
    <Screen
      footer={
        <Button disabled={loading || !pickupPoint || !returnPoint} variant="action" onPress={handleSearch}>
          Buscar vehiculos
        </Button>
      }
    >
      <View className="gap-2 pt-2">
        <Text className="text-3xl font-light text-primary">Buscar vehiculos</Text>
        <Text className="text-base text-muted">Completa los datos de tu viaje</Text>
      </View>

      {loading ? (
        <View className="mt-6">
          <LoadingState label="Cargando lugares de entrega..." />
        </View>
      ) : null}

      {error ? (
        <View className="mt-6">
          <ErrorState
            title="No se pudieron cargar los lugares"
            description={error.message}
            actionLabel="Reintentar"
            onAction={() => {
              void refetch();
            }}
          />
        </View>
      ) : null}

      <Card className="mt-8 gap-0 p-0">
        <SearchRow
          icon={<MapPin color="#2563EB" size={18} />}
          label="Punto de entrega / recogida"
          value={pickupPoint?.nombre ?? 'Seleccionar punto de recogida'}
          onPress={() => setSelector('pickup')}
        />
        <Divider />

        {!sameLocation ? (
          <>
            <SearchRow
              icon={<MapPin color="#2563EB" size={18} />}
              label="Punto de devolucion"
              value={returnPoint?.nombre ?? 'Seleccionar punto de devolucion'}
              onPress={() => setSelector('return')}
            />
            <Divider />
          </>
        ) : null}

        <Pressable
          className="flex-row items-center justify-between px-4 py-4"
          onPress={() =>
            setSameLocation((value) => {
              const nextValue = !value;
              if (nextValue && pickupPoint) {
                setReturnPoint(pickupPoint);
              }
              return nextValue;
            })
          }
        >
          <Text className="text-sm font-medium text-text">Devolver en el mismo punto</Text>
          <View
            className={`h-7 w-12 justify-center rounded-full px-1 ${
              sameLocation ? 'items-end bg-action' : 'items-start bg-slate-200'
            }`}
          >
            <View className="h-5 w-5 rounded-full bg-white" />
          </View>
        </Pressable>
        <Divider />

        <SearchRow
          icon={<Calendar color="#2563EB" size={18} />}
          label="Fecha y hora de entrega"
          value={formatDate(startDate.toISOString())}
          onPress={() => setActivePicker({ field: 'start', mode: 'date' })}
        />
        <Divider />
        <SearchRow
          icon={<Calendar color="#2563EB" size={18} />}
          label="Fecha y hora de devolucion"
          value={formatDate(endDate.toISOString())}
          onPress={() => setActivePicker({ field: 'end', mode: 'date' })}
        />
      </Card>

      {validationError ? (
        <View className="mt-4 rounded-2xl bg-red-50 p-4">
          <Text className="text-sm font-medium text-danger">{validationError}</Text>
        </View>
      ) : null}

      {activePicker ? (
        <DateTimePicker
          value={activePicker.field === 'start' ? startDate : endDate}
          mode={activePicker.mode}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDatePickerChange}
        />
      ) : null}

      <DeliveryPointSelector
        points={deliveryPoints}
        title={selector === 'pickup' ? 'Selecciona lugar de recogida' : 'Selecciona lugar de devolucion'}
        visible={selector !== null}
        onClose={() => setSelector(null)}
        onSelect={handleSelectPoint}
      />
    </Screen>
  );
}

function Divider() {
  return <View className="mx-4 h-px bg-slate-100" />;
}

function SearchRow({
  icon,
  label,
  value,
  onPress,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  onPress?: () => void;
}) {
  return (
    <Pressable className="flex-row items-center gap-3 px-4 py-4" onPress={onPress}>
      {icon}
      <View className="flex-1">
        <Text className="text-xs text-muted">{label}</Text>
        <Text className="mt-1 text-base text-text">{value}</Text>
      </View>
      <ChevronDown color="#9CA3AF" size={18} />
    </Pressable>
  );
}

function DeliveryPointSelector({
  points,
  title,
  visible,
  onClose,
  onSelect,
}: {
  points: DeliveryPoint[];
  title: string;
  visible: boolean;
  onClose: () => void;
  onSelect: (point: DeliveryPoint) => void;
}) {
  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
      <View className="flex-1 justify-end bg-black/40">
        <View className="max-h-[75%] rounded-t-3xl bg-white px-5 pb-6 pt-4">
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="text-lg font-medium text-primary">{title}</Text>
            <Pressable className="h-10 w-10 items-center justify-center rounded-full" onPress={onClose}>
              <X color="#111827" size={20} />
            </Pressable>
          </View>

          <FlatList
            data={points}
            ItemSeparatorComponent={() => <View className="h-px bg-slate-100" />}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <Pressable className="py-4" onPress={() => onSelect(item)}>
                <Text className="text-base font-medium text-text">{item.nombre}</Text>
                <Text className="mt-1 text-xs text-action">{item.tipo}</Text>
                <Text className="mt-1 text-sm text-muted">
                  {item.direccion} · {item.ciudad}
                </Text>
              </Pressable>
            )}
          />
        </View>
      </View>
    </Modal>
  );
}
