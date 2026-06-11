import { Text, View } from 'react-native';
import { CheckCircle } from 'lucide-react-native';

import { Button, Card, Screen } from '../../../shared/components';
import { useAuthStore } from '../../../store/auth.store';

const validatedDocuments = [
  'Selfie',
  'Cedula (frente)',
  'Cedula (reverso)',
  'Licencia (frente)',
  'Licencia (reverso)',
];

type ValidationSuccessScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
  };
};

export function ValidationSuccessScreen({ navigation }: ValidationSuccessScreenProps) {
  const markDocumentsApproved = useAuthStore((state) => state.markDocumentsApproved);

  function handleContinue() {
    markDocumentsApproved();
    navigation.navigate('Payment');
  }

  return (
    <Screen
      footer={
        <Button variant="action" onPress={handleContinue}>
          Continuar al pago
        </Button>
      }
    >
      <View className="flex-1 items-center justify-center py-10">
        <View className="h-24 w-24 items-center justify-center rounded-full bg-green-50">
          <CheckCircle color="#16A34A" size={48} />
        </View>

        <Text className="mt-6 text-center text-2xl font-light text-primary">Documentos validados</Text>
        <Text className="mt-3 text-center text-base text-muted">
          Tu identidad ha sido verificada correctamente. Ahora puedes continuar con tu reserva.
        </Text>

        <Card className="mt-8 w-full gap-3">
          {validatedDocuments.map((document) => (
            <View key={document} className="flex-row items-center justify-between">
              <Text className="text-sm text-muted">{document}</Text>
              <CheckCircle color="#16A34A" size={18} />
            </View>
          ))}
        </Card>
      </View>
    </Screen>
  );
}
