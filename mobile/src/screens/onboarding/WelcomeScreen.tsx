/**
 * ADHDer — Welcome Screen (Onboarding)
 * Animated welcome carousel with 3 slides
 */

import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  FlatList,
  ViewToken,
} from 'react-native';
import Animated, {
  FadeInUp,
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { Text, Button } from '../../components/ui';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    emoji: '🧠',
    title: 'Your ADHD Companion',
    subtitle: 'An AI-powered system that understands how your brain works — not against it, but with it.',
  },
  {
    id: '2',
    emoji: '🧩',
    title: 'Break Tasks Into Tiny Steps',
    subtitle: 'Every big task becomes a series of small, actionable micro-steps. Start small, build momentum.',
  },
  {
    id: '3',
    emoji: '🌱',
    title: 'Grow At Your Pace',
    subtitle: 'No streak penalties. No shame. Every comeback earns XP. Your growth is always forward.',
  },
];

interface Props {
  navigation: any;
}

export const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  // Floating animation for emoji
  const floatY = useSharedValue(0);
  React.useEffect(() => {
    floatY.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: 2000 }),
        withTiming(10, { duration: 2000 })
      ),
      -1,
      true
    );
  }, []);

  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setCurrentIndex(viewableItems[0].index || 0);
      }
    }
  ).current;

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.navigate('Survey');
    }
  };

  const renderSlide = ({ item, index }: { item: typeof slides[0]; index: number }) => (
    <View style={styles.slide}>
      <Animated.View style={[styles.emojiContainer, floatStyle]}>
        <Animated.Text
          entering={FadeInUp.delay(200).springify()}
          style={styles.emoji}
        >
          {item.emoji}
        </Animated.Text>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(400).springify()}>
        <Text variant="h1" align="center" style={styles.title}>
          {item.title}
        </Text>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(600).springify()}>
        <Text
          variant="body"
          color={colors.text.secondary}
          align="center"
          style={styles.subtitle}
        >
          {item.subtitle}
        </Text>
      </Animated.View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
      />

      {/* Pagination dots */}
      <View style={styles.pagination}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentIndex && styles.dotActive,
            ]}
          />
        ))}
      </View>

      {/* CTA */}
      <Animated.View entering={FadeInDown.delay(800)} style={styles.cta}>
        <Button
          title={currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
          fullWidth
          size="lg"
        />
        {currentIndex < slides.length - 1 && (
          <Button
            title="Skip"
            onPress={() => navigation.navigate('Survey')}
            variant="ghost"
            style={styles.skipBtn}
          />
        )}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  slide: {
    width,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  emojiContainer: {
    marginBottom: spacing.xl,
  },
  emoji: {
    fontSize: 80,
  },
  title: {
    marginBottom: spacing.md,
  },
  subtitle: {
    paddingHorizontal: spacing.md,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.surface.muted,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.accent.primary,
  },
  cta: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  skipBtn: {
    marginTop: spacing.sm,
  },
});
