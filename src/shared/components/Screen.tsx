import { PropsWithChildren, ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenProps = PropsWithChildren<{
  scroll?: boolean;
  className?: string;
  contentClassName?: string;
  footer?: ReactNode;
}>;

export function Screen({
  children,
  scroll = true,
  className = '',
  contentClassName = '',
  footer,
}: ScreenProps) {
  const containerClassName = `flex-1 bg-background px-5 ${className}`;
  const bodyBottomSpace = footer ? 'pb-28' : 'pb-8';

  if (scroll) {
    return (
      <SafeAreaView className="flex-1 bg-background" edges={['top', 'left', 'right']}>
        <ScrollView className={containerClassName} showsVerticalScrollIndicator={false}>
          <View className={`${bodyBottomSpace} pt-4 ${contentClassName}`}>{children}</View>
        </ScrollView>
        {footer ? (
          <SafeAreaView edges={['bottom']} className="border-t border-border bg-white/90 px-5 pt-4">
            <View className="pb-4">{footer}</View>
          </SafeAreaView>
        ) : null}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className={containerClassName} edges={['top', 'left', 'right']}>
      <View className={`flex-1 ${contentClassName}`}>{children}</View>
      {footer ? (
        <SafeAreaView edges={['bottom']} className="border-t border-border bg-white/90 px-5 pt-4">
          <View className="pb-4">{footer}</View>
        </SafeAreaView>
      ) : null}
    </SafeAreaView>
  );
}
