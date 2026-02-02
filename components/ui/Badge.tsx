import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors, spacing, borderRadius, typography } from '@/constants/theme';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'mint' | 'peach';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const variantStyles: Record<BadgeVariant, { container: ViewStyle; text: TextStyle; dot: string }> = {
  default: {
    container: { backgroundColor: colors.gray[100] },
    text: { color: colors.text.primary },
    dot: colors.gray[400],
  },
  success: {
    container: { backgroundColor: '#dcfce7' },
    text: { color: '#166534' },
    dot: colors.success,
  },
  warning: {
    container: { backgroundColor: '#fef3c7' },
    text: { color: '#92400e' },
    dot: colors.warning,
  },
  error: {
    container: { backgroundColor: '#fee2e2' },
    text: { color: '#991b1b' },
    dot: colors.error,
  },
  info: {
    container: { backgroundColor: '#dbeafe' },
    text: { color: '#1e40af' },
    dot: colors.info,
  },
  mint: {
    container: { backgroundColor: colors.mint[100] },
    text: { color: colors.mint[500] },
    dot: colors.mint[400],
  },
  peach: {
    container: { backgroundColor: colors.peach[50] },
    text: { color: '#9a3412' },
    dot: colors.peach[200],
  },
};

const sizeStyles: Record<BadgeSize, { container: ViewStyle; text: TextStyle; dotSize: number }> = {
  sm: {
    container: {
      paddingVertical: spacing[0],
      paddingHorizontal: spacing[2],
      borderRadius: borderRadius.sm,
    },
    text: { fontSize: typography.fontSize.xs },
    dotSize: 6,
  },
  md: {
    container: {
      paddingVertical: spacing[1],
      paddingHorizontal: spacing[3],
      borderRadius: borderRadius.md,
    },
    text: { fontSize: typography.fontSize.sm },
    dotSize: 8,
  },
  lg: {
    container: {
      paddingVertical: spacing[2],
      paddingHorizontal: spacing[4],
      borderRadius: borderRadius.lg,
    },
    text: { fontSize: typography.fontSize.base },
    dotSize: 10,
  },
};

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  style,
  textStyle,
}: BadgeProps) {
  const variantStyle = variantStyles[variant];
  const sizeStyle = sizeStyles[size];

  return (
    <View
      style={[
        styles.container,
        variantStyle.container,
        sizeStyle.container,
        style,
      ]}
      accessibilityRole="text"
    >
      {dot && (
        <View
          style={[
            styles.dot,
            {
              width: sizeStyle.dotSize,
              height: sizeStyle.dotSize,
              borderRadius: sizeStyle.dotSize / 2,
              backgroundColor: variantStyle.dot,
            },
          ]}
        />
      )}
      <Text
        style={[
          styles.text,
          variantStyle.text,
          sizeStyle.text,
          textStyle,
        ]}
      >
        {children}
      </Text>
    </View>
  );
}

// Predefined status badges for common use cases
type StatusType = 'present' | 'absent' | 'late' | 'excused' | 'pending' | 'approved' | 'rejected' | 'completed';

const statusConfig: Record<StatusType, { label: string; variant: BadgeVariant }> = {
  present: { label: '출석', variant: 'success' },
  absent: { label: '결석', variant: 'error' },
  late: { label: '지각', variant: 'warning' },
  excused: { label: '사유결석', variant: 'info' },
  pending: { label: '대기중', variant: 'default' },
  approved: { label: '승인', variant: 'success' },
  rejected: { label: '거절', variant: 'error' },
  completed: { label: '완료', variant: 'mint' },
};

interface StatusBadgeProps {
  status: StatusType;
  size?: BadgeSize;
  showDot?: boolean;
  style?: ViewStyle;
}

export function StatusBadge({
  status,
  size = 'md',
  showDot = true,
  style,
}: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge
      variant={config.variant}
      size={size}
      dot={showDot}
      style={style}
    >
      {config.label}
    </Badge>
  );
}

// Numeric badge (for notification counts, etc.)
interface CountBadgeProps {
  count: number;
  max?: number;
  variant?: BadgeVariant;
  style?: ViewStyle;
}

export function CountBadge({
  count,
  max = 99,
  variant = 'error',
  style,
}: CountBadgeProps) {
  if (count <= 0) return null;

  const displayCount = count > max ? `${max}+` : count.toString();

  return (
    <View
      style={[
        styles.countContainer,
        { backgroundColor: variantStyles[variant].dot },
        style,
      ]}
      accessibilityLabel={`${count}개의 알림`}
    >
      <Text style={styles.countText}>
        {displayCount}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  dot: {
    marginRight: spacing[1],
  },
  text: {
    fontWeight: typography.fontWeight.medium,
  },
  countContainer: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[1],
  },
  countText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
});
