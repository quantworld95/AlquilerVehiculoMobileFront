import { Text, View } from 'react-native';

import { Button } from './Button';

type ErrorStateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function ErrorState({ title, description, actionLabel, onAction }: ErrorStateProps) {
  return (
    <View className="gap-4 rounded-3xl border border-red-100 bg-red-50 p-5">
      <View className="gap-1">
        <Text className="text-lg font-bold text-danger">{title}</Text>
        {description ? <Text className="text-sm text-muted">{description}</Text> : null}
      </View>
      {actionLabel ? (
        <Button variant="secondary" onPress={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </View>
  );
}
