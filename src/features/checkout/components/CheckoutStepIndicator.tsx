import { Text, View } from 'react-native';

const steps = ['Resumen', 'Validacion', 'Pago', 'Contrato', 'Confirmacion'];

type CheckoutStepIndicatorProps = {
  currentStep: number;
};

export function CheckoutStepIndicator({ currentStep }: CheckoutStepIndicatorProps) {
  return (
    <View className="gap-2">
      <Text className="text-sm font-semibold text-muted">
        Paso {currentStep} de {steps.length}
      </Text>
      <View className="flex-row gap-2">
        {steps.map((step, index) => (
          <View
            key={step}
            className={`h-2 flex-1 rounded-full ${
              index + 1 <= currentStep ? 'bg-action' : 'bg-border'
            }`}
          />
        ))}
      </View>
    </View>
  );
}
