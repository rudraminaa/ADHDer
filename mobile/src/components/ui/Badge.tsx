/**
 * ADHDer — Badge Component
 * For difficulty tags, status indicators, etc.
 */

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Text } from './Text';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'xp';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

const variantColors: Record<BadgeVariant, { bg: string; text: string }> = {
  default: { bg: colors.surface.muted, text: colors.text.secondary },
  success: { bg: 'rgba(78, 205, 196, 0.15)', text: colors.accent.secondary },
  warning: { bg: 'rgba(255, 213, 79, 0.15)', text: colors.accent.warning },
  danger:  { bg: 'rgba(239, 83, 80, 0.15)', text: colors.accent.danger },
  info:    { bg: 'rgba(123, 110, 246, 0.15)', text: colors.accent.primary },
  xp:      { bg: colors.xp.glow, text: colors.accent.primary },
};

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'default',
  size = 'sm',
  style,
}) => {
  const colorScheme = variantColors[variant];
  const isSmall = size === 'sm';

  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: colorScheme.bg,
          paddingVertical: isSmall ? 2 : spacing.xs,
          paddingHorizontal: isSmall ? spacing.sm : spacing.md - 4,
        },
        style,
      ]}
    >
      <Text
        variant={isSmall ? 'label' : 'caption'}
        color={colorScheme.text}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
});
