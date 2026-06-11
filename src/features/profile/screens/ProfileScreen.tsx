import { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { BadgeCheck, Calendar, Car, ChevronRight, FileText, IdCard, LogOut, Mail, MapPin, Phone, User } from 'lucide-react-native';

import { Button, Card, Screen } from '../../../shared/components';
import { useAuthStore } from '../../../store/auth.store';

type ProfileScreenProps = {
  navigation: {
    navigate: (screen: string, params?: unknown) => void;
  };
};

export function ProfileScreen({ navigation }: ProfileScreenProps) {
  const { isAuthenticated, user, signOut, setPendingRedirect } = useAuthStore();

  function goToAuth(screen: 'Login' | 'Register') {
    setPendingRedirect(null);
    navigation.navigate('Inicio', { screen });
  }

  if (!isAuthenticated || !user) {
    return (
      <Screen scroll={false} className="px-6" contentClassName="items-center justify-center">
        <User color="#D1D5DB" size={64} />
        <Text className="mt-4 text-center text-xl font-light text-primary">Tu perfil</Text>
        <Text className="mt-2 text-center text-sm text-muted">
          Inicia sesion o crea una cuenta para ver tus datos, documentos y reservas.
        </Text>
        <View className="mt-8 w-full gap-3">
          <Button variant="action" onPress={() => goToAuth('Login')}>
            Iniciar sesion
          </Button>
          <Button variant="secondary" onPress={() => goToAuth('Register')}>
            Crear cuenta
          </Button>
        </View>
      </Screen>
    );
  }

  return (
    <Screen className="px-0" contentClassName="pt-0">
      <View className="items-center bg-white px-6 pb-8 pt-12">
        <View className="h-20 w-20 items-center justify-center rounded-full bg-blue-50">
          <User color="#2563EB" size={40} />
        </View>
        <Text className="mt-4 text-center text-2xl font-light text-primary">{user.name}</Text>
        <Text className="mt-1 text-center text-sm text-muted">{user.email}</Text>
        <Text className="mt-2 text-center text-xs text-muted">
          ID cliente: {user.clienteId}
        </Text>
      </View>

      <View className="gap-4 px-6 py-6">
        <Card className="gap-1 p-4">
          <Text className="px-3 pb-2 text-sm font-medium text-primary">Datos personales</Text>
          <ProfileRow
            icon={<Mail color="#2563EB" size={18} />}
            label="Email"
            value={user.email}
          />
          <ProfileRow icon={<Phone color="#2563EB" size={18} />} label="Telefono" value={displayValue(user.phone)} />
          <ProfileRow
            icon={<MapPin color="#2563EB" size={18} />}
            label="Direccion"
            value={displayValue(user.address)}
          />
          <ProfileRow
            icon={<Calendar color="#2563EB" size={18} />}
            label="Fecha de nacimiento"
            value={displayValue(user.birthDate)}
          />
        </Card>

        <Card className="gap-1 p-4">
          <Text className="px-3 pb-2 text-sm font-medium text-primary">Documento de identidad</Text>
          <ProfileRow
            icon={<IdCard color="#2563EB" size={18} />}
            label="Tipo de documento"
            value={displayValue(user.documentType)}
          />
          <ProfileRow
            icon={<IdCard color="#2563EB" size={18} />}
            label="Numero de documento"
            value={displayValue(user.documentNumber)}
          />
          <ProfileRow
            icon={<BadgeCheck color="#2563EB" size={18} />}
            label="Estado de cuenta"
            value={displayValue(user.status)}
          />
        </Card>

        <Card className="gap-1 p-4">
          <Text className="px-3 pb-2 text-sm font-medium text-primary">Licencia de conducir</Text>
          <ProfileRow
            icon={<Car color="#2563EB" size={18} />}
            label="Numero de licencia"
            value={displayValue(user.licenseNumber)}
          />
          <ProfileRow
            icon={<Car color="#2563EB" size={18} />}
            label="Categoria"
            value={displayValue(user.licenseCategory)}
          />
          <ProfileRow
            icon={<Calendar color="#2563EB" size={18} />}
            label="Fecha de vencimiento"
            value={displayValue(user.licenseExpirationDate)}
          />
        </Card>

        <Card className="gap-4 p-4">
          <Text className="text-sm text-muted">Validacion de cuenta</Text>
          <ValidationRow label="Perfil completo" value="Completo" tone="success" />
          <ValidationRow
            label="Documentos validados"
            value={user.documentStatus === 'approved' ? 'Validados' : 'Pendientes'}
            tone={user.documentStatus === 'approved' ? 'success' : 'warning'}
          />
        </Card>

        <Pressable className="flex-row items-center gap-3 rounded-2xl border border-border bg-white p-4">
          <FileText color="#2563EB" size={22} />
          <Text className="flex-1 text-sm text-text">Mis documentos</Text>
          <ChevronRight color="#9CA3AF" size={18} />
        </Pressable>

        <Button className="mt-4 border-danger" variant="secondary" leftIcon={<LogOut color="#DC2626" size={18} />} onPress={signOut}>
          Cerrar sesion
        </Button>
      </View>
    </Screen>
  );
}

function ProfileRow({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <Pressable className="flex-row items-center gap-3 rounded-xl p-3">
      {icon}
      <View className="flex-1">
        <Text className="text-xs text-muted">{label}</Text>
        <Text className="mt-1 text-sm text-text">{value}</Text>
      </View>
      <ChevronRight color="#9CA3AF" size={18} />
    </Pressable>
  );
}

function displayValue(value: string): string {
  return value.trim() || 'No registrado';
}

function ValidationRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: 'success' | 'warning';
}) {
  const toneClassName = tone === 'success' ? 'bg-green-50 text-success' : 'bg-amber-50 text-warning';
  const [backgroundClassName, textClassName] = toneClassName.split(' ');

  return (
    <View className="flex-row items-center justify-between">
      <Text className="text-sm text-text">{label}</Text>
      <View className={`rounded-full px-3 py-1 ${backgroundClassName}`}>
        <Text className={`text-xs font-medium ${textClassName}`}>{value}</Text>
      </View>
    </View>
  );
}
