import { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';

type AppHeaderProps = {
  title?: string;
  onBack?: () => void;
  rightSlot?: ReactNode;
  progress?: {
    current: number;
    total: number;
  };
};

export function AppHeader({ title, onBack, rightSlot, progress }: AppHeaderProps) {
  const progressPercent = progress ? Math.min((progress.current / progress.total) * 100, 100) : 0;

  return (
    <View className="border-b border-border bg-white px-4 py-3">
      <View className="flex-row items-center gap-3">
        {onBack ? (
          <Pressable className="h-10 w-10 items-center justify-center rounded-full" onPress={onBack}>
            <ArrowLeft color="#111827" size={20} />
          </Pressable>
        ) : null}

        {title ? (
          <Text className="flex-1 text-lg font-medium text-text" numberOfLines={1}>
            {title}
          </Text>
        ) : (
          <View className="flex-1" />
        )}

        {rightSlot}
      </View>

      {progress ? (
        <View className="mt-3 flex-row items-center gap-2">
          <View className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200">
            <View className="h-full rounded-full bg-action" style={{ width: `${progressPercent}%` }} />
          </View>
          <Text className="text-xs text-muted">
            {progress.current} de {progress.total}
          </Text>
        </View>
      ) : null}
    </View>
  );
}
