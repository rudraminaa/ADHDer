/**
 * ADHDer — Home Screen
 * Per Design.md: Recommendation Panel + Current Task + XP + Mood
 */

import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Text, Card, ProgressBar, Badge } from '../../components/ui';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { useUserStore } from '../../stores/useUserStore';
import { useTaskStore } from '../../stores/useTaskStore';
import { xpProgressInLevel, xpToNextLevel, calculateLevel } from '../../utils/xp';

const { width } = Dimensions.get('window');

// Mood emoji mapping
const moodEmojis: Record<string, string> = {
  calm: '😌',
  focused: '🎯',
  overwhelmed: '😰',
  low: '😔',
  anxious: '😟',
  energized: '⚡',
};

interface Props {
  navigation: any;
}

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const user = useUserStore((s) => s.user);
  const currentEmotion = useUserStore((s) => s.currentEmotion);
  const activeTask = useTaskStore((s) => s.activeTask);

  // Placeholder data while backend isn't connected
  const xp = user?.xp ?? 150;
  const level = calculateLevel(xp);
  const progress = xpProgressInLevel(xp);
  const toNext = xpToNextLevel(xp);
  const name = user?.name ?? 'there';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header — Greeting + Mood */}
      <Animated.View entering={FadeInDown.delay(100)} style={styles.header}>
        <View>
          <Text variant="h2">
            {getGreeting()}, {name} 👋
          </Text>
          <Text variant="body" color={colors.text.secondary} style={styles.subtitle}>
            Let's make today count
          </Text>
        </View>
        <TouchableOpacity style={styles.moodButton}>
          <Text style={styles.moodEmoji}>{moodEmojis[currentEmotion] || '😌'}</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* XP Bar */}
      <Animated.View entering={FadeInDown.delay(200)}>
        <Card variant="elevated" style={styles.xpCard}>
          <View style={styles.xpHeader}>
            <View style={styles.xpLevel}>
              <Text variant="label" color={colors.accent.primary}>
                LEVEL {level}
              </Text>
            </View>
            <Text variant="caption" color={colors.text.muted}>
              {toNext} XP to next level
            </Text>
          </View>
          <ProgressBar
            progress={progress}
            showGlow
            height={6}
            style={styles.xpBar}
          />
          <Text variant="caption" color={colors.text.muted} style={styles.xpTotal}>
            {xp} XP total
          </Text>
        </Card>
      </Animated.View>

      {/* Recommendation Card */}
      <Animated.View entering={FadeInDown.delay(300)}>
        <Card
          variant="elevated"
          onPress={() => navigation.navigate('Chat')}
          style={styles.recommendationCard}
        >
          <View style={styles.recommendationHeader}>
            <Badge label="SUGGESTED" variant="info" />
          </View>
          <Text variant="h3" style={styles.recommendationTitle}>
            Talk to your AI companion
          </Text>
          <Text variant="body" color={colors.text.secondary}>
            Check in about how you're feeling and get personalized support for your day.
          </Text>
          <View style={styles.recommendationReason}>
            <Text variant="caption" color={colors.text.muted}>
              💡 Based on your current mood and time of day
            </Text>
          </View>
        </Card>
      </Animated.View>

      {/* Current Task */}
      <Animated.View entering={FadeInDown.delay(400)}>
        <Text variant="label" color={colors.text.muted} style={styles.sectionLabel}>
          CURRENT TASK
        </Text>
        {activeTask ? (
          <Card
            variant="elevated"
            onPress={() => navigation.navigate('Tasks', { screen: 'TaskDetail', params: { taskId: activeTask.id } })}
          >
            <Text variant="h3">{activeTask.title}</Text>
            <View style={styles.taskMeta}>
              <Badge
                label={activeTask.difficulty.toUpperCase()}
                variant={activeTask.difficulty === 'easy' ? 'success' : activeTask.difficulty === 'medium' ? 'warning' : 'danger'}
              />
              <Badge label={`+${activeTask.xpValue} XP`} variant="xp" />
            </View>
            <ProgressBar
              progress={
                activeTask.microSteps.filter((s) => s.completed).length /
                Math.max(activeTask.microSteps.length, 1)
              }
              color={colors.accent.secondary}
              height={4}
              style={styles.taskProgress}
            />
            <Text variant="caption" color={colors.text.muted}>
              {activeTask.microSteps.filter((s) => s.completed).length}/{activeTask.microSteps.length} steps done
            </Text>
          </Card>
        ) : (
          <Card
            variant="outlined"
            onPress={() => navigation.navigate('Tasks')}
            style={styles.emptyTask}
          >
            <Text variant="body" color={colors.text.muted} align="center">
              No active task. Tap to add one ✨
            </Text>
          </Card>
        )}
      </Animated.View>

      {/* Quick Actions */}
      <Animated.View entering={FadeInDown.delay(500)} style={styles.quickActions}>
        <Text variant="label" color={colors.text.muted} style={styles.sectionLabel}>
          QUICK ACTIONS
        </Text>
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Chat')}
          >
            <Text style={styles.actionEmoji}>💬</Text>
            <Text variant="caption" color={colors.text.secondary}>Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Tasks')}
          >
            <Text style={styles.actionEmoji}>✅</Text>
            <Text variant="caption" color={colors.text.secondary}>New Task</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Progress')}
          >
            <Text style={styles.actionEmoji}>📊</Text>
            <Text variant="caption" color={colors.text.secondary}>Insights</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
          >
            <Text style={styles.actionEmoji}>🧘</Text>
            <Text variant="caption" color={colors.text.secondary}>Breathe</Text>
          </TouchableOpacity>
        </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  subtitle: {
    marginTop: spacing.xs,
  },
  moodButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surface.elevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moodEmoji: {
    fontSize: 24,
  },
  xpCard: {
    marginBottom: spacing.md,
  },
  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  xpLevel: {
    backgroundColor: colors.xp.glow,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: borderRadius.sm,
  },
  xpBar: {
    marginBottom: spacing.xs,
  },
  xpTotal: {
    textAlign: 'right',
  },
  recommendationCard: {
    marginBottom: spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent.primary,
  },
  recommendationHeader: {
    marginBottom: spacing.sm,
  },
  recommendationTitle: {
    marginBottom: spacing.xs,
  },
  recommendationReason: {
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 0.5,
    borderTopColor: colors.surface.border,
  },
  sectionLabel: {
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  taskMeta: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  taskProgress: {
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  emptyTask: {
    paddingVertical: spacing.xl,
  },
  quickActions: {
    marginTop: spacing.sm,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginHorizontal: spacing.xs,
    backgroundColor: colors.surface.default,
    borderRadius: borderRadius.md,
  },
  actionEmoji: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
});
