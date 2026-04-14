/**
 * ADHDer — Card Component
 * Dark glassmorphic card with soft shadow
 */

import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
  animated?: boolean;
  animationDelay?: number;
  style?: ViewStyle;
}

export const Card: React.FC<CardProps> = ({
  children,
  onPress,
  variant = 'default',
  animated = false,
  animationDelay = 0,
  style,
}) => {
  const variantStyle = getVariantStyle(variant);

  const content = (
    <View style={[styles.base, variantStyle, style]}>
      {children}
    </View>
  );

  const wrappedContent = onPress ? (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      {content}
    </TouchableOpacity>
  ) : (
    content
  );

  if (animated) {
    return (
      <Animated.View entering={FadeInDown.delay(animationDelay).duration(300).springify()}>
        {wrappedContent}
      </Animated.View>
    );
  }

  return wrappedContent;
};

function getVariantStyle(variant: string): ViewStyle {
  switch (variant) {
    case 'elevated':
      return {
        backgroundColor: colors.surface.elevated,
        ...shadows.md,
      };
    case 'outlined':
      return {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: colors.surface.border,
      };
    default:
      return {
        backgroundColor: colors.surface.default,
      };
  }
}

const styles = StyleSheet.create({
  base: {
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    overflow: 'hidden',
  },
});
