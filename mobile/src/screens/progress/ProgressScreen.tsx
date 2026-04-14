/**
 * ADHDer — Progress Screen
 * XP bar, level, recent XP history, weekly summary
 */

import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Text, Card, ProgressBar, Badge } from '../../components/ui';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { useUserStore } from '../../stores/useUserStore';
import { calculateLevel, xpProgressInLevel, xpToNextLevel, xpForLevel } from '../../utils/xp';

// Demo XP history
const DEMO_XP_HISTORY = [
  { id: '1', action: 'Task completed', xp: 25, time: '2 min ago' },
  { id: '2', action: 'Step completed', xp: 10, time: '5 min ago' },
  { id: '3', action: 'Step completed', xp: 10, time: '8 min ago' },
  { id: '4', action: 'Task started', xp: 5, time: '10 min ago' },
  { id: '5', action: 'Recovery bonus', xp: 15, time: '1 hour ago' },
  { id: '6', action: 'CBT exercise', xp: 20, time: '2 hours ago' },
  { id: '7', action: 'Step completed', xp: 10, time: '3 hours ago' },
  { id: '8', action: 'Task completed', xp: 25, time: 'Yesterday' },
];

export const ProgressScreen: React.FC = () => {
  const user = useUserStore((s) => s.user);

  const xp = user?.xp ?? 150;
  const level = calculateLevel(xp);
  const progress = xpProgressInLevel(xp);
  const toNext = xpToNextLevel(xp);
  const currentLevelXP = xpForLevel(level);
  const nextLevelXP = xpForLevel(level + 1);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Text variant="h2" style={styles.header}>Progress</Text>

      {/* Level Card */}
      <Animated.View entering={FadeInDown.delay(100)}>
        <Card variant="elevated" style={styles.levelCard}>
          <View style={styles.levelCenter}>
            <View style={styles.levelBadge}>
              <Text variant="h1" color={colors.accent.primary} align="center">
                {level}
              </Text>
            </View>
            <Text variant="label" color={colors.text.secondary} style={styles.levelLabel}>
              LEVEL
            </Text>
          </View>

          <View style={styles.xpSection}>
            <View style={styles.xpRow}>
              <Text variant="bodyMedium">{xp} XP</Text>
              <Text variant="caption" color={colors.text.muted}>
                {toNext} to Level {level + 1}
              </Text>
            </View>
            <ProgressBar
              progress={progress}
              showGlow
              height={10}
            />
            <View style={styles.xpRange}>
              <Text variant="caption" color={colors.text.muted}>
                {currentLevelXP}
              </Text>
              <Text variant="caption" color={colors.text.muted}>
                {nextLevelXP}
              </Text>
            </View>
          </View>
        </Card>
      </Animated.View>

      {/* Weekly Summary */}
      <Animated.View entering={FadeInDown.delay(200)}>
        <Card variant="elevated" style={styles.weeklyCard}>
          <Text variant="h3" style={styles.weeklyTitle}>This Week</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text variant="h2" color={colors.accent.secondary}>12</Text>
              <Text variant="caption" color={colors.text.muted}>Tasks Done</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text variant="h2" color={colors.accent.primary}>285</Text>
              <Text variant="caption" color={colors.text.muted}>XP Earned</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text variant="h2" color={colors.accent.tertiary}>5</Text>
              <Text variant="caption" color={colors.text.muted}>Day Streak</Text>
            </View>
          </View>
        </Card>
      </Animated.View>

      {/* Skill Domains Preview */}
      <Animated.View entering={FadeInDown.delay(300)}>
        <Text variant="label" color={colors.text.muted} style={styles.sectionLabel}>
          SKILL DOMAINS
        </Text>
        {[
          { name: 'Focus', emoji: '🎯', progress: 0.6, color: colors.accent.primary },
          { name: 'Action', emoji: '⚡', progress: 0.4, color: colors.accent.tertiary },
          { name: 'Consistency', emoji: '🔄', progress: 0.3, color: colors.accent.secondary },
          { name: 'Emotional Regulation', emoji: '💜', progress: 0.2, color: colors.accent.warning },
        ].map((domain, index) => (
          <Animated.View
            key={domain.name}
            entering={FadeInDown.delay(300 + index * 80)}
          >
            <View style={styles.domainItem}>
              <View style={styles.domainHeader}>
                <Text style={styles.domainEmoji}>{domain.emoji}</Text>
                <Text variant="bodyMedium">{domain.name}</Text>
                <Text variant="caption" color={colors.text.muted} style={styles.domainPercent}>
                  {Math.round(domain.progress * 100)}%
                </Text>
              </View>
              <ProgressBar
                progress={domain.progress}
                color={domain.color}
                height={4}
              />
            </View>
          </Animated.View>
        ))}
      </Animated.View>

      {/* XP History */}
      <Animated.View entering={FadeInDown.delay(500)}>
        <Text variant="label" color={colors.text.muted} style={styles.sectionLabel}>
          RECENT ACTIVITY
        </Text>
        {DEMO_XP_HISTORY.map((item, index) => (
          <Animated.View
            key={item.id}
            entering={FadeInUp.delay(index * 50)}
          >
            <View style={styles.historyItem}>
              <View>
                <Text variant="body">{item.action}</Text>
                <Text variant="caption" color={colors.text.muted}>{item.time}</Text>
              </View>
              <Badge label={`+${item.xp} XP`} variant="xp" />
            </View>
          </Animated.View>
        ))}
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  content: {
    padding: spacing.xl,
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    marginBottom: spacing.lg,
  },
  levelCard: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  levelCenter: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  levelBadge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.xp.glow,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.accent.primary,
  },
  levelLabel: {
    marginTop: spacing.sm,
  },
  xpSection: {
    width: '100%',
  },
  xpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  xpRange: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  weeklyCard: {
    marginBottom: spacing.md,
  },
  weeklyTitle: {
    marginBottom: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.surface.border,
    marginVertical: spacing.xs,
  },
  sectionLabel: {
    marginBottom: spacing.md,
    marginTop: spacing.md,
  },
  domainItem: {
    marginBottom: spacing.md,
    backgroundColor: colors.surface.default,
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  domainHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  domainEmoji: {
    fontSize: 18,
    marginRight: spacing.sm,
  },
  domainPercent: {
    marginLeft: 'auto',
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.surface.border,
  },
});
