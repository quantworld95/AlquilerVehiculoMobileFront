import { PropsWithChildren } from 'react';
import { View } from 'react-native';

type BottomActionBarProps = PropsWithChildren<{
  className?: string;
}>;

export function BottomActionBar({ children, className = '' }: BottomActionBarProps) {
  return <View className={`gap-3 ${className}`}>{children}</View>;
}
