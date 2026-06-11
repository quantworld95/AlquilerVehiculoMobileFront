import { PropsWithChildren } from 'react';
import { View } from 'react-native';

type CardProps = PropsWithChildren<{
  className?: string;
}>;

export function Card({ children, className = '' }: CardProps) {
  return (
    <View className={`rounded-2xl border border-border bg-white p-4 shadow-sm ${className}`}>
      {children}
    </View>
  );
}
