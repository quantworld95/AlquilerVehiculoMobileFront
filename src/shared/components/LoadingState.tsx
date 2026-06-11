import { ActivityIndicator, Text, View } from 'react-native';

export function LoadingState({ label = 'Cargando...' }: { label?: string }) {
  return (
    <View className="items-center justify-center gap-3 rounded-3xl bg-white p-6">
      <ActivityIndicator color="#0B1F3A" />
      <Text className="text-sm text-muted">{label}</Text>
    </View>
  );
}
