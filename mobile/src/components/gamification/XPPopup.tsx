/**
 * ADHDer — XP Popup Overlay
 * Global toast for XP awards with animated float-up + glow
 * Rendered at root level, triggered via useGameStore
 */

import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import { Text } from '../ui';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';
import { useGameStore } from '../../stores/useGameStore';

const { width } = Dimensions.get('window');

function XPToast({ amount, action, onDone }: { amount: number; action: string; onDone: () => void }) {
  const translateY = useSharedValue(50);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);

  useEffect(() => {
    // Enter
    translateY.value = withTiming(-20, { duration: 400, easing: Easing.out(Easing.cubic) });
    opacity.value = withTiming(1, { duration: 300 });
    scale.value = withSequence(
      withTiming(1.15, { duration: 200 }),
      withTiming(1, { duration: 150 })
    );

    // Exit after delay
    translateY.value = withDelay(
      1800,
      withTiming(-80, { duration: 400 }, () => {
        runOnJS(onDone)();
      })
    );
    opacity.value = withDelay(1800, withTiming(0, { duration: 400 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.toast, animatedStyle]}>
      <View style={styles.toastContent}>
        <Text style={styles.xpIcon}>✨</Text>
        <Text variant="h3" color={colors.accent.primary}>
          +{amount} XP
        </Text>
      </View>
      <Text variant="caption" color={colors.text.muted}>
        {action}
      </Text>
    </Animated.View>
  );
}

export function XPPopupOverlay() {
  const queue = useGameStore((s) => s.xpPopupQueue);
  const dequeue = useGameStore((s) => s.dequeueXPPopup);

  const currentPopup = queue.length > 0 ? queue[0] : null;

  if (!currentPopup) return null;

  return (
    <View style={styles.overlay} pointerEvents="none">
      <XPToast
        key={currentPopup.id}
        amount={currentPopup.amount}
        action={currentPopup.action}
        onDone={dequeue}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 120,
    zIndex: 9999,
  },
  toast: {
    backgroundColor: colors.surface.elevated,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.xp.glow,
    ...shadows.glow,
  },
  toastContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  xpIcon: {
    fontSize: 20,
  },
});
