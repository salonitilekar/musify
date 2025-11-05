import { Track, Mood } from '@/types';
import { mockTracks } from '@/data/mockData';

// Mood detection keywords mapping
const MOOD_KEYWORDS: Record<Mood, string[]> = {
  happy: ['happy', 'joy', 'excited', 'great', 'wonderful', 'amazing', 'love', 'celebrate', 'good', 'fantastic'],
  sad: ['sad', 'down', 'depressed', 'lonely', 'hurt', 'crying', 'tears', 'miss', 'heartbroken', 'broken'],
  anxious: ['anxious', 'nervous', 'worried', 'panic', 'fear', 'scared', 'uneasy', 'stressed', 'overwhelmed'],
  stressed: ['stressed', 'pressure', 'overwhelmed', 'tired', 'exhausted', 'busy', 'deadline', 'work', 'pressure'],
  energetic: ['energetic', 'pumped', 'motivated', 'ready', 'excited', 'hype', 'workout', 'exercise', 'run'],
  calm: ['calm', 'peaceful', 'relaxed', 'chill', 'zen', 'serene', 'quiet', 'tranquil'],
  focused: ['focus', 'concentrate', 'study', 'work', 'productive', 'code', 'write', 'read', 'learn'],
  nostalgic: ['nostalgic', 'memories', 'remember', 'old', 'past', 'childhood', 'miss', 'back in the day'],
  motivated: ['motivated', 'inspired', 'determined', 'goals', 'achieve', 'success', 'win', 'conquer'],
  relaxed: ['relax', 'unwind', 'chill', 'easy', 'slow', 'breathe', 'meditate', 'peace'],
};

// Music genre mapping to moods
const MOOD_GENRES: Record<Mood, string[]> = {
  happy: ['Pop', 'Dance', 'Electronic'],
  sad: ['Pop', 'R&B', 'Alternative'],
  anxious: ['Classical', 'Ambient', 'Jazz'],
  stressed: ['Classical', 'Ambient', 'Acoustic'],
  energetic: ['Pop', 'Hip-Hop', 'Electronic'],
  calm: ['Jazz', 'Classical', 'Ambient'],
  focused: ['Classical', 'Instrumental', 'Ambient'],
  nostalgic: ['Pop', 'Rock', 'Classical'],
  motivated: ['Pop', 'Hip-Hop', 'Rock'],
  relaxed: ['Jazz', 'Acoustic', 'Ambient'],
};

// Mood-based playlist configurations
const MOOD_PLAYLIST_CONFIG: Record<Mood, { genres: string[], energy: number, tempo: 'slow' | 'medium' | 'fast' }> = {
  happy: { genres: ['Pop', 'Dance'], energy: 0.8, tempo: 'fast' },
  sad: { genres: ['Pop', 'R&B'], energy: 0.3, tempo: 'slow' },
  anxious: { genres: ['Classical', 'Ambient'], energy: 0.2, tempo: 'slow' },
  stressed: { genres: ['Classical', 'Ambient'], energy: 0.2, tempo: 'slow' },
  energetic: { genres: ['Pop', 'Hip-Hop'], energy: 0.9, tempo: 'fast' },
  calm: { genres: ['Jazz', 'Ambient'], energy: 0.3, tempo: 'slow' },
  focused: { genres: ['Classical', 'Instrumental'], energy: 0.4, tempo: 'medium' },
  nostalgic: { genres: ['Pop', 'Rock'], energy: 0.5, tempo: 'medium' },
  motivated: { genres: ['Pop', 'Hip-Hop'], energy: 0.8, tempo: 'fast' },
  relaxed: { genres: ['Jazz', 'Acoustic'], energy: 0.3, tempo: 'slow' },
};

/**
 * Detects mood from user message using keyword matching
 */
export function detectMoodFromMessage(message: string): Mood | null {
  const lowerMessage = message.toLowerCase();
  
  // Score each mood based on keyword matches
  const moodScores: Record<Mood, number> = {
    happy: 0,
    sad: 0,
    anxious: 0,
    stressed: 0,
    energetic: 0,
    calm: 0,
    focused: 0,
    nostalgic: 0,
    motivated: 0,
    relaxed: 0,
  };

  // Count keyword matches
  Object.entries(MOOD_KEYWORDS).forEach(([mood, keywords]) => {
    keywords.forEach((keyword) => {
          if (lowerMessage.includes(keyword)) {
            moodScores[mood as Mood] += 1;
          }
        });
  });

  // Find mood with highest score
  const maxScore = Math.max(...Object.values(moodScores));
  
  if (maxScore === 0) {
    return null; // No mood detected
  }

  // Return mood with highest score
  const detectedMood = Object.entries(moodScores).find(
    ([_, score]) => score === maxScore
  )?.[0] as Mood;

  return detectedMood;
}

/**
 * Gets mood-based music recommendations
 */
export function getMoodBasedRecommendations(mood: Mood): Track[] {
  const config = MOOD_PLAYLIST_CONFIG[mood];
  const preferredGenres = MOOD_GENRES[mood];

  // Filter tracks by genre preference
  let recommendations = mockTracks.filter((track) =>
    preferredGenres.includes(track.genre || '')
  );

  // If not enough tracks, include all tracks
  if (recommendations.length < 5) {
    recommendations = [...mockTracks];
  }

  // Sort by energy level (if we had that data, we'd use it)
  // For now, we'll shuffle and take a good mix
  const shuffled = [...recommendations].sort(() => Math.random() - 0.5);

  // Return 6-8 tracks for a good playlist
  return shuffled.slice(0, Math.min(8, shuffled.length));
}

/**
 * Gets mood-specific welcome message
 */
export function getMoodWelcomeMessage(mood: Mood): string {
  const messages: Record<Mood, string> = {
    happy: "Great to hear you're feeling good! Let's keep that positive energy flowing! 🎉",
    sad: "I'm here for you. Let's find some music that can help comfort and uplift you. 💚",
    anxious: "Let's breathe together. I'll find some calming music to help you feel more centered.",
    stressed: "Take a moment. Let's unwind with some relaxing music to help you decompress.",
    energetic: "High energy! Perfect time for some upbeat tracks to keep you moving!",
    calm: "Beautiful peaceful state. Let's enhance it with some soothing sounds.",
    focused: "Focus mode! I'll find music that helps you concentrate and stay productive.",
    nostalgic: "Let's take a trip down memory lane with some classic tunes.",
    motivated: "You've got this! Let's power up with some inspiring tracks!",
    relaxed: "Perfect time to chill. Let's keep that relaxed vibe going.",
  };

  return messages[mood];
}

/**
 * Analyzes multiple messages to detect overall mood
 */
export function detectMoodFromContext(messages: string[]): Mood {
  const moodCounts: Record<Mood, number> = {
    happy: 0,
    sad: 0,
    anxious: 0,
    stressed: 0,
    energetic: 0,
    calm: 0,
    focused: 0,
    nostalgic: 0,
    motivated: 0,
    relaxed: 0,
  };

  messages.forEach((message) => {
    const mood = detectMoodFromMessage(message);
    if (mood) {
      moodCounts[mood] += 1;
    }
  });

  // Return the most common mood, or default to calm
  const maxCount = Math.max(...Object.values(moodCounts));
  if (maxCount === 0) {
    return 'calm'; // Default mood
  }

  const dominantMood = Object.entries(moodCounts).find(
    ([_, count]) => count === maxCount
  )?.[0] as Mood;

  return dominantMood;
}

/**
 * Gets contextual music recommendations based on user's current activity
 */
export function getContextualRecommendations(
  mood: Mood,
  activity?: string
): Track[] {
  let recommendations = getMoodBasedRecommendations(mood);

  // Adjust based on activity
  if (activity) {
    const lowerActivity = activity.toLowerCase();
    
    if (lowerActivity.includes('workout') || lowerActivity.includes('exercise')) {
      recommendations = mockTracks
        .filter((t) => t.genre === 'Pop' || t.genre === 'Hip-Hop')
        .slice(0, 8);
    } else if (lowerActivity.includes('study') || lowerActivity.includes('work')) {
      recommendations = mockTracks
        .filter((t) => t.genre === 'Classical' || t.genre === 'Jazz')
        .slice(0, 8);
    } else if (lowerActivity.includes('sleep') || lowerActivity.includes('rest')) {
      recommendations = mockTracks
        .filter((t) => t.genre === 'Classical' || t.genre === 'Ambient')
        .slice(0, 8);
    }
  }

  return recommendations.length > 0 ? recommendations : getMoodBasedRecommendations(mood);
}
