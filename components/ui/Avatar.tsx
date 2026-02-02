import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { colors, borderRadius, typography } from '@/constants/theme';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  source?: string | null;
  name?: string;
  size?: AvatarSize;
  style?: ViewStyle;
}

const sizeConfig: Record<AvatarSize, { container: number; text: number }> = {
  xs: { container: 24, text: typography.fontSize.xs },
  sm: { container: 32, text: typography.fontSize.sm },
  md: { container: 40, text: typography.fontSize.base },
  lg: { container: 56, text: typography.fontSize.xl },
  xl: { container: 80, text: typography.fontSize['3xl'] },
};

const avatarColors = [
  colors.mint[200],
  colors.mint[300],
  colors.mint[400],
  colors.peach[100],
  colors.peach[200],
  colors.peach[300],
  colors.info,
  colors.success,
];

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function getColorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return avatarColors[Math.abs(hash) % avatarColors.length];
}

export default function Avatar({
  source,
  name = '',
  size = 'md',
  style,
}: AvatarProps) {
  const config = sizeConfig[size];
  const initials = getInitials(name || '??');
  const backgroundColor = getColorFromName(name);

  const containerStyle: ViewStyle = {
    width: config.container,
    height: config.container,
    borderRadius: config.container / 2,
  };

  if (source) {
    return (
      <View style={[styles.container, containerStyle, style]}>
        <Image
          source={{ uri: source }}
          style={styles.image}
          contentFit="cover"
          transition={200}
          accessibilityLabel={name ? `${name}의 프로필 사진` : '프로필 사진'}
        />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        styles.initialsContainer,
        containerStyle,
        { backgroundColor },
        style,
      ]}
      accessibilityLabel={name ? `${name}의 아바타` : '아바타'}
    >
      <Text
        style={[
          styles.initialsText,
          { fontSize: config.text },
        ]}
      >
        {initials}
      </Text>
    </View>
  );
}

// Avatar Group for showing multiple avatars
interface AvatarGroupProps {
  avatars: Array<{ source?: string; name: string }>;
  max?: number;
  size?: AvatarSize;
  style?: ViewStyle;
}

export function AvatarGroup({
  avatars,
  max = 4,
  size = 'sm',
  style,
}: AvatarGroupProps) {
  const config = sizeConfig[size];
  const visibleAvatars = avatars.slice(0, max);
  const remainingCount = avatars.length - max;
  const overlap = config.container * 0.3;

  return (
    <View style={[styles.groupContainer, style]}>
      {visibleAvatars.map((avatar, index) => (
        <View
          key={index}
          style={[
            styles.groupAvatar,
            { marginLeft: index === 0 ? 0 : -overlap },
            { zIndex: visibleAvatars.length - index },
          ]}
        >
          <Avatar
            source={avatar.source}
            name={avatar.name}
            size={size}
            style={styles.groupAvatarBorder}
          />
        </View>
      ))}
      {remainingCount > 0 && (
        <View
          style={[
            styles.groupAvatar,
            styles.remainingContainer,
            {
              marginLeft: -overlap,
              width: config.container,
              height: config.container,
              borderRadius: config.container / 2,
            },
          ]}
        >
          <Text
            style={[
              styles.remainingText,
              { fontSize: config.text * 0.8 },
            ]}
          >
            +{remainingCount}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  initialsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: {
    color: colors.white,
    fontWeight: typography.fontWeight.semibold,
  },
  groupContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupAvatar: {
    borderWidth: 2,
    borderColor: colors.white,
    borderRadius: borderRadius.full,
  },
  groupAvatarBorder: {
    borderWidth: 0,
  },
  remainingContainer: {
    backgroundColor: colors.gray[300],
    alignItems: 'center',
    justifyContent: 'center',
  },
  remainingText: {
    color: colors.text.primary,
    fontWeight: typography.fontWeight.semibold,
  },
});
