/**
 * ADHDer — Task List Screen
 * Task cards with difficulty badges and XP preview
 */

import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Animated, { FadeInDown, FadeInUp, Layout } from 'react-native-reanimated';
import { Text, Card, Badge, Button, Input, ProgressBar } from '../../components/ui';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { useTaskStore } from '../../stores/useTaskStore';
import { Task, TaskDifficulty } from '../../types';

// Demo tasks for initial state
const DEMO_TASKS: Task[] = [
  {
    id: '1',
    userId: '1',
    title: 'Review project proposal',
    description: 'Go through the new project proposal draft',
    status: 'active',
    difficulty: 'medium',
    microSteps: [
      { id: '1a', title: 'Open the document', completed: true, order: 0 },
      { id: '1b', title: 'Read the summary section', completed: true, order: 1 },
      { id: '1c', title: 'Note 3 key concerns', completed: false, order: 2 },
      { id: '1d', title: 'Write feedback in comments', completed: false, order: 3 },
    ],
    xpValue: 25,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    userId: '1',
    title: 'Clean workspace',
    description: 'Tidy up desk area',
    status: 'pending',
    difficulty: 'easy',
    microSteps: [
      { id: '2a', title: 'Clear papers from desk', completed: false, order: 0 },
      { id: '2b', title: 'Organize cables', completed: false, order: 1 },
      { id: '2c', title: 'Wipe surface', completed: false, order: 2 },
    ],
    xpValue: 15,
    createdAt: new Date().toISOString(),
  },
];

interface Props {
  navigation: any;
}

export const TaskListScreen: React.FC<Props> = ({ navigation }) => {
  const tasks = useTaskStore((s) => s.tasks);
  const setTasks = useTaskStore((s) => s.setTasks);
  const addTask = useTaskStore((s) => s.addTask);
  const [showInput, setShowInput] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Initialize with demo tasks if empty
  React.useEffect(() => {
    if (tasks.length === 0) {
      setTasks(DEMO_TASKS);
    }
  }, []);

  const handleAddTask = useCallback(() => {
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      userId: '1',
      title: newTaskTitle.trim(),
      description: '',
      status: 'pending',
      difficulty: 'medium',
      microSteps: [],
      xpValue: 25,
      createdAt: new Date().toISOString(),
    };

    addTask(newTask);
    setNewTaskTitle('');
    setShowInput(false);

    // TODO: Call backend to decompose task into micro-steps
  }, [newTaskTitle]);

  const getDifficultyVariant = (difficulty: TaskDifficulty) => {
    switch (difficulty) {
      case 'easy': return 'success';
      case 'medium': return 'warning';
      case 'hard': return 'danger';
    }
  };

  const renderTask = ({ item, index }: { item: Task; index: number }) => {
    const completedSteps = item.microSteps.filter((s) => s.completed).length;
    const totalSteps = item.microSteps.length;
    const taskProgress = totalSteps > 0 ? completedSteps / totalSteps : 0;

    return (
      <Animated.View
        entering={FadeInDown.delay(index * 80)}
        layout={Layout.springify()}
      >
        <Card
          variant="elevated"
          onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
          style={styles.taskCard}
        >
          <View style={styles.taskHeader}>
            <Text variant="h3" style={styles.taskTitle} numberOfLines={2}>
              {item.title}
            </Text>
            {item.status === 'completed' && (
              <Text style={styles.checkmark}>✓</Text>
            )}
          </View>

          <View style={styles.taskBadges}>
            <Badge
              label={item.difficulty.toUpperCase()}
              variant={getDifficultyVariant(item.difficulty) as any}
            />
            <Badge label={`+${item.xpValue} XP`} variant="xp" />
            {totalSteps > 0 && (
              <Text variant="caption" color={colors.text.muted}>
                {completedSteps}/{totalSteps} steps
              </Text>
            )}
          </View>

          {totalSteps > 0 && (
            <ProgressBar
              progress={taskProgress}
              color={colors.accent.secondary}
              height={3}
              style={styles.taskProgressBar}
            />
          )}
        </Card>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h2">Tasks</Text>
        <Text variant="body" color={colors.text.secondary}>
          {tasks.filter((t) => t.status !== 'completed').length} active
        </Text>
      </View>

      {/* Add Task Input */}
      {showInput ? (
        <Animated.View entering={FadeInUp} style={styles.addTaskContainer}>
          <Input
            placeholder="What do you need to do?"
            value={newTaskTitle}
            onChangeText={setNewTaskTitle}
            autoFocus
            onSubmitEditing={handleAddTask}
            returnKeyType="done"
          />
          <View style={styles.addTaskActions}>
            <Button
              title="Cancel"
              variant="ghost"
              size="sm"
              onPress={() => {
                setShowInput(false);
                setNewTaskTitle('');
              }}
            />
            <Button
              title="Add & Decompose ✨"
              size="sm"
              onPress={handleAddTask}
              disabled={!newTaskTitle.trim()}
            />
          </View>
        </Animated.View>
      ) : null}

      {/* Task List */}
      <FlatList
        data={tasks.filter((t) => t.status !== 'archived')}
        renderItem={renderTask}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📝</Text>
            <Text variant="h3" align="center">No tasks yet</Text>
            <Text variant="body" color={colors.text.secondary} align="center">
              Add a task and I'll break it into tiny, doable steps
            </Text>
          </View>
        }
      />

      {/* FAB */}
      {!showInput && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => setShowInput(true)}
          activeOpacity={0.8}
        >
          <Text style={styles.fabIcon}>+</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  addTaskContainer: {
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.md,
  },
  addTaskActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  list: {
    padding: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: 100,
    gap: spacing.sm,
  },
  taskCard: {
    marginBottom: 0,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  taskTitle: {
    flex: 1,
    marginRight: spacing.sm,
  },
  checkmark: {
    fontSize: 20,
    color: colors.accent.secondary,
  },
  taskBadges: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
    alignItems: 'center',
  },
  taskProgressBar: {
    marginTop: spacing.sm,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: spacing.xxxl,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  fab: {
    position: 'absolute',
    bottom: spacing.xl,
    right: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.accent.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: colors.accent.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  fabIcon: {
    fontSize: 28,
    color: colors.white,
    fontWeight: '300',
    marginTop: -2,
  },
});
