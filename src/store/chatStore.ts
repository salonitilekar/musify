import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { generateId } from '@/utils';
import { Track } from '@/types';
import { getMoodBasedRecommendations, detectMoodFromMessage } from '@/utils/moodDetection';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export type Mood = 
  | 'happy' 
  | 'sad' 
  | 'anxious' 
  | 'stressed' 
  | 'energetic' 
  | 'calm' 
  | 'focused' 
  | 'nostalgic'
  | 'motivated'
  | 'relaxed';

export interface MoodState {
  currentMood: Mood | null;
  confidence: number;
  detectedAt: Date | null;
  context: string[];
}

interface ChatStore {
  messages: ChatMessage[];
  isTyping: boolean;
  moodState: MoodState;
  conversationStage: 'greeting' | 'assessing' | 'recommending' | 'conversing';
  questionsAsked: number;
  
  // Actions
  sendMessage: (message: string, setQueue: (tracks: Track[], index?: number) => void) => Promise<void>;
  addMessage: (message: ChatMessage) => void;
  setTyping: (typing: boolean) => void;
  detectMood: (message: string) => Mood | null;
  recommendMusic: (mood: Mood, setQueue: (tracks: Track[], index?: number) => void) => Promise<void>;
  resetChat: () => void;
}

const MOOD_QUESTIONS = [
  "How are you feeling right now?",
  "What's on your mind today?",
  "What would help you feel better right now?",
  "Are you looking to relax, energize, or focus?",
  "What kind of music usually helps you?",
];

const MOOD_RESPONSES: Record<Mood, string[]> = {
  happy: [
    "That's wonderful! Let's keep that positive energy going! 🎉",
    "Great to hear you're feeling good! Let's celebrate with some upbeat music!",
  ],
  sad: [
    "I understand. Let's find some music that can help lift your spirits. 💚",
    "It's okay to feel this way. Music can be a great companion. Let me find something soothing.",
  ],
  anxious: [
    "I hear you. Let's find some calming music to help you feel more centered.",
    "Anxiety can be challenging. Let's breathe together with some peaceful melodies.",
  ],
  stressed: [
    "Stress is tough. Let's unwind with some relaxing music.",
    "Take a moment. I'll find some music to help you decompress.",
  ],
  energetic: [
    "Ready to move! Let's find some high-energy tracks to keep you going!",
    "High energy vibes! Perfect for getting things done or having fun!",
  ],
  calm: [
    "Peaceful vibes! Let's maintain that tranquility with some soothing sounds.",
    "Perfect state of mind. Let's enhance it with calming music.",
  ],
  focused: [
    "Time to focus! Let's find some instrumental tracks to help you concentrate.",
    "Focus mode activated! I'll find music that enhances your productivity.",
  ],
  nostalgic: [
    "Feeling nostalgic? Let's take a trip down memory lane with some classic tunes.",
    "Memories can be powerful. Let's explore some timeless music together.",
  ],
  motivated: [
    "Motivated and ready! Let's find some inspiring tracks to fuel your drive!",
    "You've got this! Let's power up with some motivational music.",
  ],
  relaxed: [
    "Relaxed and chill. Perfect time for some ambient, peaceful music.",
    "Enjoying the calm. Let's keep that relaxed vibe going.",
  ],
};

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      // Initial state
      messages: [],
      isTyping: false,
      moodState: {
        currentMood: null,
        confidence: 0,
        detectedAt: null,
        context: [],
      },
      conversationStage: 'greeting',
      questionsAsked: 0,

      // Actions
      sendMessage: async (message: string, setQueue: (tracks: Track[]) => void) => {
        // Add user message
        const userMessage: ChatMessage = {
          id: generateId(),
          role: 'user',
          content: message,
          timestamp: new Date(),
        };

        set((state) => ({
          messages: [...state.messages, userMessage],
          moodState: {
            ...state.moodState,
            context: [...state.moodState.context, message.toLowerCase()],
          },
        }));

        // Detect mood from message
        const detectedMood = detectMoodFromMessage(message);
        const { moodState, conversationStage, questionsAsked } = get();

        // Update mood state if detected
        if (detectedMood) {
          set({
            moodState: {
              currentMood: detectedMood,
              confidence: 0.8,
              detectedAt: new Date(),
              context: [...moodState.context, message.toLowerCase()],
            },
            conversationStage: 'recommending',
          });
        }

        // Set typing indicator
        set({ isTyping: true });

        // Simulate thinking time
        await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

        let assistantResponse = '';

        // Generate response based on conversation stage
        if (conversationStage === 'greeting') {
          assistantResponse = `Hi! I'm your mood-based music assistant. ${MOOD_QUESTIONS[0]}`;
          set({ conversationStage: 'assessing', questionsAsked: 1 });
        } else if (detectedMood && conversationStage === 'recommending') {
          // Provide mood-specific response and recommend music
          const responses = MOOD_RESPONSES[detectedMood];
          assistantResponse = responses[Math.floor(Math.random() * responses.length)];
          
          // Recommend music
          await get().recommendMusic(detectedMood, setQueue);
          
          assistantResponse += `\n\nI've created a playlist based on how you're feeling. Would you like to talk more about it, or try a different mood?`;
          set({ conversationStage: 'conversing' });
        } else if (conversationStage === 'assessing') {
          // Continue assessment
          if (questionsAsked < MOOD_QUESTIONS.length) {
            assistantResponse = MOOD_QUESTIONS[questionsAsked];
            set({ questionsAsked: questionsAsked + 1 });
          } else {
            // Enough info gathered, detect mood from context
            const finalMood = detectMoodFromMessage(message) || 'calm';
            assistantResponse = `Thanks for sharing! Based on what you've told me, I think ${finalMood} music would help. Let me create a playlist for you.`;
            set({
              conversationStage: 'recommending',
              moodState: {
                currentMood: finalMood as Mood,
                confidence: 0.7,
                detectedAt: new Date(),
                context: moodState.context,
              },
            });
            await get().recommendMusic(finalMood as Mood, setQueue);
          }
        } else {
          // Conversational responses
          if (message.toLowerCase().includes('thank') || message.toLowerCase().includes('thanks')) {
            assistantResponse = "You're welcome! 💚 How's the music feeling?";
          } else if (message.toLowerCase().includes('change') || message.toLowerCase().includes('different')) {
            assistantResponse = "Sure! What mood are you looking for now?";
            set({ conversationStage: 'assessing', questionsAsked: 0 });
          } else if (detectedMood) {
            const responses = MOOD_RESPONSES[detectedMood];
            assistantResponse = responses[Math.floor(Math.random() * responses.length)];
            await get().recommendMusic(detectedMood, setQueue);
          } else {
            assistantResponse = "I'm here to help you find the perfect music for your mood. How are you feeling?";
            set({ conversationStage: 'assessing', questionsAsked: 0 });
          }
        }

        // Add assistant response
        const assistantMessage: ChatMessage = {
          id: generateId(),
          role: 'assistant',
          content: assistantResponse,
          timestamp: new Date(),
        };

        set((state) => ({
          messages: [...state.messages, assistantMessage],
          isTyping: false,
        }));
      },

      addMessage: (message: ChatMessage) => {
        set((state) => ({
          messages: [...state.messages, message],
        }));
      },

      setTyping: (typing: boolean) => {
        set({ isTyping: typing });
      },

      detectMood: (message: string) => {
        return detectMoodFromMessage(message);
      },

      recommendMusic: async (mood: Mood, setQueue: (tracks: Track[]) => void) => {
        const recommendations = getMoodBasedRecommendations(mood);
        setQueue(recommendations);
      },

      resetChat: () => {
        set({
          messages: [],
          isTyping: false,
          moodState: {
            currentMood: null,
            confidence: 0,
            detectedAt: null,
            context: [],
          },
          conversationStage: 'greeting',
          questionsAsked: 0,
        });
      },
    }),
    {
      name: 'chat-storage',
      partialize: (state) => ({
        moodState: state.moodState,
        conversationStage: state.conversationStage,
      }),
    }
  )
);
