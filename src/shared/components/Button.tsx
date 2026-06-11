import { PropsWithChildren, ReactNode } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

type ButtonVariant = 'primary' | 'action' | 'secondary' | 'ghost' | 'success' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = PropsWithChildren<{
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  leftIcon?: ReactNode;
}>;

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary',
  action: 'bg-action',
  secondary: 'bg-white border border-border',
  ghost: 'bg-transparent',
  success: 'bg-success',
  danger: 'bg-danger',
};

const textClasses: Record<ButtonVariant, string> = {
  primary: 'text-white',
  action: 'text-white',
  secondary: 'text-primary',
  ghost: 'text-action',
  success: 'text-white',
  danger: 'text-white',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-10 rounded-xl px-4',
  md: 'min-h-12 rounded-xl px-5',
  lg: 'min-h-14 rounded-xl px-5',
};

export function Button({
  children,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
  size = 'lg',
  className = '',
  leftIcon,
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const indicatorColor = variant === 'secondary' || variant === 'ghost' ? '#0B1F3A' : '#FFFFFF';

  return (
    <Pressable
      className={`items-center justify-center ${sizeClasses[size]} ${variantClasses[variant]} ${
        isDisabled ? 'opacity-60' : ''
      } ${className}`}
      disabled={isDisabled}
      onPress={onPress}
    >
      <View className="flex-row items-center justify-center gap-2">
        {leftIcon && !loading ? leftIcon : null}
        {loading ? (
          <ActivityIndicator color={indicatorColor} />
        ) : (
          <Text className={`text-base font-semibold ${textClasses[variant]}`}>{children}</Text>
        )}
      </View>
    </Pressable>
  );
}
