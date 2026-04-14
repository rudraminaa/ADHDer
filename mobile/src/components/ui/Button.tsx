/**
 * ADHDer — Button Component
 * Primary/secondary/ghost variants with haptic feedback
 */

import React, { useCallback } from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  ActivityIndicator,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Text } from './Text';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { animations } from '../../theme/animations';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  style?: ViewStyle;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  fullWidth = false,
  style,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.96, animations.spring.snappy);
  }, []);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, animations.spring.gentle);
  }, []);

  const variantStyles = getVariantStyles(variant, disabled);
  const sizeStyles = getSizeStyles(size);

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[
        styles.base,
        variantStyles.container,
        sizeStyles.container,
        fullWidth && styles.fullWidth,
        animatedStyle,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variantStyles.textColor}
        />
      ) : (
        <>
          {icon && <>{icon}</>}
          <Text
            variant="button"
            color={variantStyles.textColor}
            style={icon ? { marginLeft: spacing.sm } : undefined}
          >
            {title}
          </Text>
        </>
      )}
    </AnimatedTouchable>
  );
};

function getVariantStyles(variant: ButtonVariant, disabled: boolean) {
  const opacity = disabled ? 0.4 : 1;

  switch (variant) {
    case 'primary':
      return {
        container: {
          backgroundColor: colors.accent.primary,
          opacity,
        } as ViewStyle,
        textColor: colors.white,
      };
    case 'secondary':
      return {
        container: {
          backgroundColor: colors.surface.elevated,
          borderWidth: 1,
          borderColor: colors.surface.border,
          opacity,
        } as ViewStyle,
        textColor: colors.text.primary,
      };
    case 'ghost':
      return {
        container: {
          backgroundColor: 'transparent',
          opacity,
        } as ViewStyle,
        textColor: colors.accent.primary,
      };
    case 'danger':
      return {
        container: {
          backgroundColor: colors.accent.danger,
          opacity,
        } as ViewStyle,
        textColor: colors.white,
      };
  }
}

function getSizeStyles(size: ButtonSize) {
  switch (size) {
    case 'sm':
      return {
        container: {
          paddingVertical: spacing.xs,
          paddingHorizontal: spacing.md,
          minHeight: 36,
        } as ViewStyle,
      };
    case 'md':
      return {
        container: {
          paddingVertical: spacing.sm + 2,
          paddingHorizontal: spacing.lg,
          minHeight: 48,
        } as ViewStyle,
      };
    case 'lg':
      return {
        container: {
          paddingVertical: spacing.md,
          paddingHorizontal: spacing.xl,
          minHeight: 56,
        } as ViewStyle,
      };
  }
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
  },
  fullWidth: {
    width: '100%',
  },
});
