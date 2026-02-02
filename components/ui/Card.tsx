import {
  View,
  Pressable,
  StyleSheet,
  ViewStyle,
  StyleProp,
  PressableProps,
} from 'react-native';
import { colors, spacing, borderRadius, shadows } from '@/constants/theme';

type CardVariant = 'default' | 'elevated' | 'outlined';

interface CardProps extends Omit<PressableProps, 'style'> {
  children: React.ReactNode;
  variant?: CardVariant;
  selected?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  padding?: keyof typeof spacing;
}

const variantStyles: Record<CardVariant, ViewStyle> = {
  default: {
    backgroundColor: colors.background.primary,
    ...shadows.sm,
  },
  elevated: {
    backgroundColor: colors.background.primary,
    ...shadows.md,
  },
  outlined: {
    backgroundColor: colors.background.primary,
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
};

export default function Card({
  children,
  variant = 'default',
  selected = false,
  onPress,
  style,
  padding = 4,
  ...pressableProps
}: CardProps) {
  const variantStyle = variantStyles[variant];
  const paddingValue = spacing[padding];

  const baseStyles: StyleProp<ViewStyle> = [
    styles.container,
    variantStyle,
    { padding: paddingValue },
    selected ? styles.selected : undefined,
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        style={({ pressed }) => [
          styles.container,
          variantStyle,
          { padding: paddingValue },
          selected ? styles.selected : undefined,
          pressed ? styles.pressed : undefined,
          style,
        ]}
        onPress={onPress}
        accessibilityRole="button"
        {...pressableProps}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View style={baseStyles}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  selected: {
    borderWidth: 2,
    borderColor: colors.mint[300],
    backgroundColor: colors.mint[50],
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
});
