import { Text, TextInput, TextInputProps, View } from 'react-native';

type InputProps = TextInputProps & {
  label: string;
  error?: string;
};

export function Input({ label, error, ...props }: InputProps) {
  return (
    <View className="gap-2">
      <Text className="text-xs font-medium text-muted">{label}</Text>
      <TextInput
        className={`min-h-12 rounded-xl border bg-white px-4 text-base text-text ${
          error ? 'border-danger' : 'border-border'
        }`}
        placeholderTextColor="#6B7280"
        {...props}
      />
      {error ? <Text className="text-sm text-danger">{error}</Text> : null}
    </View>
  );
}
