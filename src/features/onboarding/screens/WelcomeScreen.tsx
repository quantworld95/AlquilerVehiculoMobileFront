import { LinearGradient } from 'expo-linear-gradient';
import { Image, Text, View } from 'react-native';

import { Button, Screen } from '../../../shared/components';

type WelcomeScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
  };
};

export function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  return (
    <Screen scroll={false} className="justify-between">
      <View className="pt-8">
        <Text className="text-sm font-semibold uppercase tracking-widest text-action">
          Rent a Car
        </Text>
        <Text className="mt-3 text-4xl font-black leading-tight text-primary">
          Reserva tu auto ideal en minutos
        </Text>
        <Text className="mt-4 text-base leading-6 text-muted">
          Busca, compara y reserva desde tu celular con pago seguro y contrato digital.
        </Text>
      </View>

      <View className="overflow-hidden rounded-[32px]">
        <LinearGradient colors={['#0B1F3A', '#2563EB']} style={{ padding: 20 }}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70' }}
            className="h-72 w-full rounded-3xl"
            resizeMode="cover"
          />
        </LinearGradient>
      </View>

      <View className="gap-4 pb-4">
        <Button onPress={() => navigation.navigate('MainTabs')}>Reservar un auto</Button>
        <Text className="text-center text-sm text-muted">
          Explora vehiculos sin iniciar sesion. Te pediremos cuenta solo al reservar.
        </Text>
      </View>
    </Screen>
  );
}
