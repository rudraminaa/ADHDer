/**
 * ADHDer — Full Survey Screen (Onboarding)
 * One question at a time, low cognitive load, smooth transitions
 * Includes ASRS + custom onboarding questions
 */

import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Animated, {
  FadeInRight,
  FadeOutLeft,
  FadeInUp,
} from 'react-native-reanimated';
import { Text, Button, ProgressBar } from '../../components/ui';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { ASRS_QUESTIONS, ONBOARDING_QUESTIONS } from '../../utils/assessment';
import { useAuthStore } from '../../stores/useAuthStore';
import { SurveyQuestion } from '../../types';

const { width } = Dimensions.get('window');

// Combined survey: onboarding lifestyle + ASRS screening
const ALL_QUESTIONS: SurveyQuestion[] = [
  ...ONBOARDING_QUESTIONS,
  ...ASRS_QUESTIONS,
];

interface Props {
  navigation: any;
}

export const SurveyScreen: React.FC<Props> = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const setOnboarded = useAuthStore((s) => s.setOnboarded);

  const currentQuestion = ALL_QUESTIONS[currentIndex];
  const progress = (currentIndex + 1) / ALL_QUESTIONS.length;
  const isLastQuestion = currentIndex === ALL_QUESTIONS.length - 1;

  const handleSelect = useCallback((value: number) => {
    setSelectedOption(value);
  }, []);

  const handleNext = useCallback(() => {
    if (selectedOption === null) return;

    const newResponses = {
      ...responses,
      [currentQuestion.id]: selectedOption,
    };
    setResponses(newResponses);
    setSelectedOption(null);

    if (isLastQuestion) {
      // Complete onboarding
      // TODO: Submit responses to backend
      setOnboarded(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [selectedOption, responses, currentQuestion, isLastQuestion]);

  const handleBack = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setSelectedOption(responses[ALL_QUESTIONS[currentIndex - 1].id] ?? null);
    }
  }, [currentIndex, responses]);

  // Category label for grouping
  const getCategoryLabel = (category: string): string => {
    switch (category) {
      case 'attention': return '🎯 Attention & Focus';
      case 'hyperactivity': return '⚡ Energy & Activity';
      case 'emotional': return '💜 Emotional Patterns';
      case 'lifestyle': return '🌙 Lifestyle';
      default: return '';
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          {currentIndex > 0 ? (
            <TouchableOpacity onPress={handleBack}>
              <Text variant="body" color={colors.accent.primary}>← Back</Text>
            </TouchableOpacity>
          ) : (
            <View />
          )}
          <Text variant="caption" color={colors.text.muted}>
            {currentIndex + 1} of {ALL_QUESTIONS.length}
          </Text>
        </View>
        <ProgressBar
          progress={progress}
          height={4}
          color={colors.accent.primary}
          style={styles.progressBar}
        />
      </View>

      {/* Question */}
      <Animated.View
        key={currentQuestion.id}
        entering={FadeInRight.duration(300)}
        exiting={FadeOutLeft.duration(200)}
        style={styles.questionContainer}
      >
        <Text
          variant="label"
          color={colors.accent.primary}
          style={styles.category}
        >
          {getCategoryLabel(currentQuestion.category)}
        </Text>

        <Text variant="h2" style={styles.questionText}>
          {currentQuestion.text}
        </Text>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedOption === option.value;
            return (
              <Animated.View
                key={option.value}
                entering={FadeInUp.delay(index * 80).springify()}
              >
                <TouchableOpacity
                  onPress={() => handleSelect(option.value)}
                  activeOpacity={0.7}
                  style={[
                    styles.option,
                    isSelected && styles.optionSelected,
                  ]}
                >
                  <View style={[styles.radio, isSelected && styles.radioSelected]}>
                    {isSelected && <View style={styles.radioInner} />}
                  </View>
                  <Text
                    variant="bodyMedium"
                    color={isSelected ? colors.text.primary : colors.text.secondary}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </View>
      </Animated.View>

      {/* CTA */}
      <View style={styles.footer}>
        <Button
          title={isLastQuestion ? 'Complete Setup' : 'Continue'}
          onPress={handleNext}
          disabled={selectedOption === null}
          fullWidth
          size="lg"
        />
      </View>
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
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  progressBar: {
    marginBottom: spacing.sm,
  },
  questionContainer: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
  },
  category: {
    marginBottom: spacing.md,
  },
  questionText: {
    marginBottom: spacing.xl,
  },
  optionsContainer: {
    gap: spacing.sm,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface.default,
    borderWidth: 1.5,
    borderColor: colors.surface.border,
  },
  optionSelected: {
    borderColor: colors.accent.primary,
    backgroundColor: 'rgba(123, 110, 246, 0.08)',
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.surface.muted,
    marginRight: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.accent.primary,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.accent.primary,
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
});
