/**
 * ADHDer — Chat Screen
 * Conversational AI interface with voice input
 */

import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TextInput,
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
import { Text, Card } from '../../components/ui';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { useChatStore } from '../../stores/useChatStore';
import { ChatMessage } from '../../types';

// Placeholder AI response while backend is not connected
const generateLocalResponse = (message: string): ChatMessage => {
  const responses = [
    "I hear you. Let's break this down into smaller, manageable steps. What's the very first thing you'd need to do?",
    "That's completely valid. ADHD brains work differently, not worse. Let's find what works for your brain.",
    "It sounds like you might be feeling overwhelmed. Want to try a 2-minute grounding exercise first?",
    "Great thinking! Let me help you turn that into actionable micro-steps you can tackle one at a time.",
    "No pressure at all. Even noticing that you're struggling is progress. What feels most manageable right now?",
  ];

  return {
    id: Date.now().toString(),
    role: 'assistant',
    content: responses[Math.floor(Math.random() * responses.length)],
    timestamp: new Date().toISOString(),
    metadata: {
      type: 'chat',
      reasoning: 'Based on your message context and current emotional state',
    },
  };
};

export const ChatScreen: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const messages = useChatStore((s) => s.messages);
  const isLoading = useChatStore((s) => s.isLoading);
  const addMessage = useChatStore((s) => s.addMessage);
  const setLoading = useChatStore((s) => s.setLoading);

  // Typing indicator animation
  const dot1 = useSharedValue(0);
  const dot2 = useSharedValue(0);
  const dot3 = useSharedValue(0);

  React.useEffect(() => {
    if (isLoading) {
      dot1.value = withRepeat(withSequence(withTiming(-4, { duration: 300 }), withTiming(0, { duration: 300 })), -1);
      dot2.value = withRepeat(withSequence(withTiming(0, { duration: 150 }), withTiming(-4, { duration: 300 }), withTiming(0, { duration: 300 })), -1);
      dot3.value = withRepeat(withSequence(withTiming(0, { duration: 300 }), withTiming(-4, { duration: 300 }), withTiming(0, { duration: 300 })), -1);
    }
  }, [isLoading]);

  const dot1Style = useAnimatedStyle(() => ({ transform: [{ translateY: dot1.value }] }));
  const dot2Style = useAnimatedStyle(() => ({ transform: [{ translateY: dot2.value }] }));
  const dot3Style = useAnimatedStyle(() => ({ transform: [{ translateY: dot3.value }] }));

  const handleSend = useCallback(() => {
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText.trim(),
      timestamp: new Date().toISOString(),
    };

    addMessage(userMessage);
    setInputText('');
    setLoading(true);

    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
      const response = generateLocalResponse(inputText);
      addMessage(response);
      setLoading(false);
    }, 1500);
  }, [inputText]);

  const toggleRecording = useCallback(() => {
    setIsRecording((prev) => !prev);
    // TODO: Implement expo-speech / expo-av voice recording
  }, []);

  const renderMessage = ({ item, index }: { item: ChatMessage; index: number }) => {
    const isUser = item.role === 'user';
    return (
      <Animated.View
        entering={FadeInUp.delay(50).springify()}
        style={[
          styles.messageRow,
          isUser ? styles.messageRowUser : styles.messageRowAI,
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            isUser ? styles.messageBubbleUser : styles.messageBubbleAI,
          ]}
        >
          <Text
            variant="body"
            color={isUser ? colors.white : colors.text.primary}
          >
            {item.content}
          </Text>
        </View>
        {/* Show reasoning for AI messages */}
        {!isUser && item.metadata?.reasoning && (
          <Text variant="caption" color={colors.text.muted} style={styles.reasoning}>
            💡 {item.metadata.reasoning}
          </Text>
        )}
      </Animated.View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'android' ? 'height' : 'padding'}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h3">AI Companion</Text>
        <Text variant="caption" color={colors.text.muted}>
          Your judgment-free ADHD support
        </Text>
      </View>

      {/* Messages */}
      {messages.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🧠</Text>
          <Text variant="h3" align="center" style={styles.emptyTitle}>
            Hey! I'm here to help.
          </Text>
          <Text variant="body" color={colors.text.secondary} align="center">
            Tell me what's on your mind, or let me know how you're feeling today.
          </Text>

          {/* Quick prompts */}
          <View style={styles.quickPrompts}>
            {[
              "I'm feeling overwhelmed today",
              "Help me break down a task",
              "I can't seem to focus",
              "I need a quick win",
            ].map((prompt, i) => (
              <TouchableOpacity
                key={i}
                style={styles.promptChip}
                onPress={() => {
                  setInputText(prompt);
                }}
              >
                <Text variant="caption" color={colors.accent.primary}>
                  {prompt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messageList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
          ListFooterComponent={
            isLoading ? (
              <View style={[styles.messageRow, styles.messageRowAI]}>
                <View style={[styles.messageBubble, styles.messageBubbleAI, styles.typingBubble]}>
                  <Animated.View style={[styles.typingDot, dot1Style]} />
                  <Animated.View style={[styles.typingDot, dot2Style]} />
                  <Animated.View style={[styles.typingDot, dot3Style]} />
                </View>
              </View>
            ) : null
          }
        />
      )}

      {/* Input Bar */}
      <Animated.View entering={FadeInDown} style={styles.inputBar}>
        <TouchableOpacity
          onPress={toggleRecording}
          style={[
            styles.micButton,
            isRecording && styles.micButtonActive,
          ]}
        >
          <Text style={styles.micIcon}>{isRecording ? '🔴' : '🎤'}</Text>
        </TouchableOpacity>

        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type or speak..."
          placeholderTextColor={colors.text.muted}
          multiline
          maxLength={1000}
          onSubmitEditing={handleSend}
          returnKeyType="send"
        />

        <TouchableOpacity
          onPress={handleSend}
          disabled={!inputText.trim()}
          style={[
            styles.sendButton,
            !inputText.trim() && styles.sendButtonDisabled,
          ]}
        >
          <Text style={styles.sendIcon}>↑</Text>
        </TouchableOpacity>
      </Animated.View>
    </KeyboardAvoidingView>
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
    borderBottomWidth: 0.5,
    borderBottomColor: colors.surface.border,
  },
  messageList: {
    padding: spacing.md,
    paddingBottom: spacing.lg,
  },
  messageRow: {
    marginBottom: spacing.sm,
    maxWidth: '85%',
  },
  messageRowUser: {
    alignSelf: 'flex-end',
  },
  messageRowAI: {
    alignSelf: 'flex-start',
  },
  messageBubble: {
    padding: spacing.md,
    borderRadius: borderRadius.lg,
  },
  messageBubbleUser: {
    backgroundColor: colors.accent.primary,
    borderBottomRightRadius: borderRadius.sm,
  },
  messageBubbleAI: {
    backgroundColor: colors.surface.elevated,
    borderBottomLeftRadius: borderRadius.sm,
  },
  reasoning: {
    marginTop: spacing.xs,
    marginLeft: spacing.xs,
  },
  typingBubble: {
    flexDirection: 'row',
    gap: 4,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.text.muted,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    marginBottom: spacing.sm,
  },
  quickPrompts: {
    marginTop: spacing.xl,
    gap: spacing.sm,
    width: '100%',
  },
  promptChip: {
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.surface.border,
    backgroundColor: colors.surface.default,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    paddingBottom: spacing.lg,
    backgroundColor: colors.bg.secondary,
    borderTopWidth: 0.5,
    borderTopColor: colors.surface.border,
    gap: spacing.sm,
  },
  micButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface.default,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micButtonActive: {
    backgroundColor: 'rgba(239, 83, 80, 0.2)',
  },
  micIcon: {
    fontSize: 18,
  },
  textInput: {
    flex: 1,
    color: colors.text.primary,
    fontSize: 15,
    maxHeight: 100,
    backgroundColor: colors.surface.default,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.accent.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.3,
  },
  sendIcon: {
    fontSize: 18,
    color: colors.white,
    fontWeight: '700',
  },
});
