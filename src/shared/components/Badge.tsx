import { Text, View } from 'react-native';

type BadgeTone = 'success' | 'warning' | 'danger' | 'neutral';

type BadgeProps = {
  label: string;
  tone?: BadgeTone;
};

const toneClasses: Record<BadgeTone, string> = {
  success: 'bg-green-50 text-success',
  warning: 'bg-amber-50 text-warning',
  danger: 'bg-red-50 text-danger',
  neutral: 'bg-slate-100 text-muted',
};

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  return (
    <View className={`self-start rounded-full px-3 py-1 ${toneClasses[tone].split(' ')[0]}`}>
      <Text className={`text-xs font-semibold ${toneClasses[tone].split(' ')[1]}`}>{label}</Text>
    </View>
  );
}
