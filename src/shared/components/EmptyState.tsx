import { Text, View } from 'react-native';

import { Button } from './Button';

type EmptyStateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View className="items-center gap-4 rounded-3xl border border-border bg-white p-6">
      <View className="h-16 w-16 rounded-full bg-slate-100" />
      <View className="items-center gap-2">
        <Text className="text-center text-xl font-bold text-text">{title}</Text>
        {description ? <Text className="text-center text-sm text-muted">{description}</Text> : null}
      </View>
      {actionLabel ? <Button onPress={onAction}>{actionLabel}</Button> : null}
    </View>
  );
}
