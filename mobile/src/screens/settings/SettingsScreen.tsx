/**
 * ADHDer — Settings Screen
 */

import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Text, Card } from '../../components/ui';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { useAuthStore } from '../../stores/useAuthStore';

export const SettingsScreen: React.FC = () => {
  const setOnboarded = useAuthStore((s) => s.setOnboarded);

  const settingsGroups = [
    {
      title: 'ACCOUNT',
      items: [
        { label: 'Profile', icon: '👤', onPress: () => {} },
        { label: 'Notifications', icon: '🔔', onPress: () => {} },
      ],
    },
    {
      title: 'CLINICAL',
      items: [
        { label: 'Assessment History', icon: '📋', onPress: () => {} },
        { label: 'CBT Exercises', icon: '🧠', onPress: () => {} },
        { label: 'Safety Resources', icon: '🛡️', onPress: () => {} },
      ],
    },
    {
      title: 'APP',
      items: [
        { label: 'Voice Input Settings', icon: '🎤', onPress: () => {} },
        { label: 'Theme', icon: '🎨', onPress: () => {} },
        { label: 'Data & Privacy', icon: '🔒', onPress: () => {} },
      ],
    },
    {
      title: 'DEBUG',
      items: [
        {
          label: 'Reset Onboarding',
          icon: '🔄',
          onPress: () => {
            Alert.alert('Reset', 'This will show the onboarding survey again.', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Reset', onPress: () => setOnboarded(false), style: 'destructive' },
            ]);
          },
        },
      ],
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text variant="h2" style={styles.header}>Settings</Text>

      {settingsGroups.map((group) => (
        <View key={group.title} style={styles.group}>
          <Text variant="label" color={colors.text.muted} style={styles.groupTitle}>
            {group.title}
          </Text>
          <Card variant="default">
            {group.items.map((item, index) => (
              <TouchableOpacity
                key={item.label}
                onPress={item.onPress}
                style={[
                  styles.settingItem,
                  index < group.items.length - 1 && styles.settingItemBorder,
                ]}
              >
                <Text style={styles.settingIcon}>{item.icon}</Text>
                <Text variant="body" style={styles.settingLabel}>
                  {item.label}
                </Text>
                <Text variant="body" color={colors.text.muted}>›</Text>
              </TouchableOpacity>
            ))}
          </Card>
        </View>
      ))}

      <View style={styles.footer}>
        <Text variant="caption" color={colors.text.muted} align="center">
          ADHDer v1.0.0
        </Text>
        <Text variant="caption" color={colors.text.muted} align="center">
          Built with 💜 for ADHD brains
        </Text>
      </View>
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
  group: {
    marginBottom: spacing.lg,
  },
  groupTitle: {
    marginBottom: spacing.sm,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  settingItemBorder: {
    borderBottomWidth: 0.5,
    borderBottomColor: colors.surface.border,
  },
  settingIcon: {
    fontSize: 18,
    marginRight: spacing.md,
  },
  settingLabel: {
    flex: 1,
  },
  footer: {
    marginTop: spacing.xl,
    gap: spacing.xs,
  },
});
