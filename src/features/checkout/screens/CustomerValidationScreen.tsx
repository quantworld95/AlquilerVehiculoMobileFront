import { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { Camera, CheckCircle, Shield } from 'lucide-react-native';

import { AppHeader, Button, Card, Screen } from '../../../shared/components';

type CustomerValidationScreenProps = {
  navigation: {
    navigate: (screen: string, params?: unknown) => void;
    goBack: () => void;
  };
};

export function CustomerValidationScreen({ navigation }: CustomerValidationScreenProps) {
  return (
    <Screen
      className="px-0"
      contentClassName="pt-0"
      footer={
        <Button
          variant="action"
          onPress={() => navigation.navigate('IdentityCapture', { documentType: 'selfie' })}
        >
          Comenzar validacion
        </Button>
      }
    >
      <AppHeader title="Validacion de identidad" onBack={navigation.goBack} />

      <View className="px-6 py-8">
        <View className="mx-auto h-24 w-24 items-center justify-center rounded-full bg-blue-50">
          <Shield color="#2563EB" size={48} />
        </View>

        <Text className="mt-6 text-center text-2xl font-light text-primary">
          Vamos a validar tu identidad
        </Text>
        <Text className="mt-3 text-center text-base text-muted">
          Necesitamos verificar tus documentos para completar tu reserva de forma segura.
        </Text>

        <View className="mt-8 gap-4">
          <ValidationStep
            icon={<Camera color="#2563EB" size={22} />}
            toneClassName="bg-blue-50"
            title="Toma 5 fotos"
            description="Selfie, cedula (ambos lados) y licencia (ambos lados)."
          />
          <ValidationStep
            icon={<CheckCircle color="#16A34A" size={22} />}
            toneClassName="bg-green-50"
            title="Fotos claras y legibles"
            description="Asegurate de que se vea toda la informacion."
          />
          <ValidationStep
            icon={<Shield color="#F59E0B" size={22} />}
            toneClassName="bg-amber-50"
            title="Datos seguros"
            description="Tu informacion esta protegida y se usara solo para validar la reserva."
          />
        </View>

        <View className="mt-8 rounded-2xl bg-blue-50 p-4">
          <Text className="text-sm font-medium text-text">Consejos</Text>
          <Text className="mt-2 text-sm leading-6 text-muted">Busca un lugar con buena iluminacion.</Text>
          <Text className="text-sm leading-6 text-muted">Sosten el celular firme al tomar las fotos.</Text>
          <Text className="text-sm leading-6 text-muted">Evita reflejos en los documentos.</Text>
        </View>
      </View>
    </Screen>
  );
}

function ValidationStep({
  icon,
  toneClassName,
  title,
  description,
}: {
  icon: ReactNode;
  toneClassName: string;
  title: string;
  description: string;
}) {
  return (
    <Card className="flex-row items-start gap-4">
      <View className={`h-10 w-10 items-center justify-center rounded-full ${toneClassName}`}>
        {icon}
      </View>
      <View className="flex-1">
        <Text className="text-base font-medium text-text">{title}</Text>
        <Text className="mt-1 text-sm text-muted">{description}</Text>
      </View>
    </Card>
  );
}
