import { Pressable, Text } from 'react-native';

type ChipProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export function Chip({ label, selected = false, onPress }: ChipProps) {
  return (
    <Pressable
      className={`mr-2 rounded-full px-4 py-2 ${
        selected ? 'bg-primary' : 'bg-white'
      }`}
      onPress={onPress}
    >
      <Text className={`text-sm font-medium ${selected ? 'text-white' : 'text-muted'}`}>
        {label}
      </Text>
    </Pressable>
  );
}
