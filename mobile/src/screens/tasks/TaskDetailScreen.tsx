/**
 * ADHDer — Task Detail Screen
 * Single-task focus view with micro-step checklist
 */

import React, { useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Animated, { FadeInDown, FadeInRight, Layout } from 'react-native-reanimated';
import { Text, Card, Badge, Button, ProgressBar } from '../../components/ui';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { useTaskStore } from '../../stores/useTaskStore';
import { useGameStore } from '../../stores/useGameStore';

interface Props {
  route: { params: { taskId: string } };
  navigation: any;
}

export const TaskDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { taskId } = route.params;
  const tasks = useTaskStore((s) => s.tasks);
  const updateTask = useTaskStore((s) => s.updateTask);
  const enqueueXPPopup = useGameStore((s) => s.enqueueXPPopup);

  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text variant="body" color={colors.text.muted}>Task not found</Text>
      </View>
    );
  }

  const completedSteps = task.microSteps.filter((s) => s.completed).length;
  const totalSteps = task.microSteps.length;
  const progress = totalSteps > 0 ? completedSteps / totalSteps : 0;

  const toggleStep = useCallback(
    (stepIndex: number) => {
      const updatedSteps = [...task.microSteps];
      updatedSteps[stepIndex] = {
        ...updatedSteps[stepIndex],
        completed: !updatedSteps[stepIndex].completed,
      };

      const wasCompleted = task.microSteps[stepIndex].completed;
      if (!wasCompleted) {
        enqueueXPPopup(10, 'Step completed');
      }

      const allCompleted = updatedSteps.every((s) => s.completed);

      updateTask({
        ...task,
        microSteps: updatedSteps,
        status: allCompleted ? 'completed' : 'active',
        completedAt: allCompleted ? new Date().toISOString() : undefined,
      });

      if (allCompleted) {
        enqueueXPPopup(25, 'Task completed!');
      }
    },
    [task]
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text variant="body" color={colors.accent.primary}>← Back</Text>
        </TouchableOpacity>
      </View>

      {/* Task Info */}
      <Animated.View entering={FadeInDown.delay(100)}>
        <Text variant="h1" style={styles.title}>{task.title}</Text>

        <View style={styles.badges}>
          <Badge
            label={task.difficulty.toUpperCase()}
            variant={task.difficulty === 'easy' ? 'success' : task.difficulty === 'medium' ? 'warning' : 'danger'}
            size="md"
          />
          <Badge label={`+${task.xpValue} XP`} variant="xp" size="md" />
          {task.status === 'completed' && (
            <Badge label="COMPLETED" variant="success" size="md" />
          )}
        </View>
      </Animated.View>

      {/* Progress */}
      <Animated.View entering={FadeInDown.delay(200)} style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text variant="bodyMedium">Progress</Text>
          <Text variant="bodyMedium" color={colors.accent.secondary}>
            {completedSteps}/{totalSteps}
          </Text>
        </View>
        <ProgressBar
          progress={progress}
          color={colors.accent.secondary}
          showGlow={progress > 0}
          height={8}
        />
      </Animated.View>

      {/* Micro Steps */}
      <Text variant="label" color={colors.text.muted} style={styles.sectionLabel}>
        MICRO-STEPS
      </Text>

      {task.microSteps.length > 0 ? (
        task.microSteps.map((step, index) => (
          <Animated.View
            key={step.id}
            entering={FadeInRight.delay(index * 80)}
            layout={Layout.springify()}
          >
            <TouchableOpacity
              onPress={() => toggleStep(index)}
              activeOpacity={0.7}
              style={[
                styles.stepItem,
                step.completed && styles.stepItemCompleted,
              ]}
            >
              <View style={[styles.checkbox, step.completed && styles.checkboxChecked]}>
                {step.completed && <Text style={styles.checkIcon}>✓</Text>}
              </View>
              <Text
                variant="body"
                color={step.completed ? colors.text.muted : colors.text.primary}
                style={step.completed ? styles.stepTextCompleted : undefined}
              >
                {step.title}
              </Text>
              {!step.completed && (
                <Text variant="caption" color={colors.text.muted} style={styles.stepXP}>
                  +10 XP
                </Text>
              )}
            </TouchableOpacity>
          </Animated.View>
        ))
      ) : (
        <Card variant="outlined" style={styles.noSteps}>
          <Text variant="body" color={colors.text.muted} align="center">
            Tap "Decompose with AI" to break this into steps
          </Text>
        </Card>
      )}

      {/* Actions */}
      <View style={styles.actions}>
        {task.microSteps.length === 0 && (
          <Button
            title="✨ Decompose with AI"
            onPress={() => {
              // TODO: Call API to decompose task
            }}
            fullWidth
          />
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: spacing.xl,
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    marginBottom: spacing.md,
  },
  badges: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  progressSection: {
    marginBottom: spacing.lg,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  sectionLabel: {
    marginBottom: spacing.md,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface.default,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  stepItemCompleted: {
    opacity: 0.7,
    borderColor: 'transparent',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.surface.muted,
    marginRight: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.accent.secondary,
    borderColor: colors.accent.secondary,
  },
  checkIcon: {
    fontSize: 14,
    color: colors.white,
    fontWeight: '700',
  },
  stepTextCompleted: {
    textDecorationLine: 'line-through',
  },
  stepXP: {
    marginLeft: 'auto',
  },
  noSteps: {
    paddingVertical: spacing.xl,
  },
  actions: {
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
});
