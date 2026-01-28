import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage Keys
const STORAGE_KEYS = {
  USER_PROFILE: '@user_profile',
  GAME_STATS: '@game_stats',
  GAME_HISTORY: '@game_history',
  ACHIEVEMENTS: '@achievements',
  SETTINGS: '@settings',
  CURRENT_LEVEL: '@current_level',
};

// Types
export type UserProfile = {
  name: string;
  createdAt: string;
  avatarEmoji?: string;
};

export type LevelStats = {
  level: 1 | 2 | 3 | 4 | 5;
  moves: number;
  timeTaken: number; 
  completedAt: string;
  perfectGame?: boolean; 
  fastCompletion?: boolean; 
};

export type GameStats = {
  totalGamesPlayed: number;
  levelsCompleted: {
    level1: number;
    level2: number;
    level3: number;
    level4: number;
    level5: number;
  };
  bestScores: {
    level1?: { moves: number; time: number };
    level2?: { moves: number; time: number };
    level3?: { moves: number; time: number };
    level4?: { moves: number; time: number };
    level5?: { moves: number; time: number };
  };
  totalMoves: number;
  totalTimePlayed: number; 
  currentStreak: number;
  longestStreak: number;
  lastPlayedDate?: string;
  perfectGames: number;
  averageMovesPerGame: number;
  fastestCompletionTime: number;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress?: number;
  maxProgress?: number;
};

export type GameSettings = {
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  timerEnabled: boolean;
  hintsEnabled: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
};

// User Profile Operations
export const saveUserProfile = async (profile: UserProfile): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  } catch (error) {
    console.error('Error saving user profile:', error);
    throw error;
  }
};

export const getUserProfile = async (): Promise<UserProfile | null> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
};

export const updateUserProfile = async (updates: Partial<UserProfile>): Promise<void> => {
  try {
    const currentProfile = await getUserProfile();
    if (currentProfile) {
      const updatedProfile = { ...currentProfile, ...updates };
      await saveUserProfile(updatedProfile);
    }
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};

// Game Stats Operations
export const getGameStats = async (): Promise<GameStats> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.GAME_STATS);
    if (data) {
      const stats = JSON.parse(data);
      // Merge with defaults to handle version updates
      return {
        totalGamesPlayed: 0,
        levelsCompleted: { level1: 0, level2: 0, level3: 0, level4: 0, level5: 0 },
        bestScores: {},
        totalMoves: 0,
        totalTimePlayed: 0,
        currentStreak: 0,
        longestStreak: 0,
        perfectGames: 0,
        averageMovesPerGame: 0,
        fastestCompletionTime: 0,
        ...stats,
      };
    }
    // Return default stats
    return {
      totalGamesPlayed: 0,
      levelsCompleted: { level1: 0, level2: 0, level3: 0, level4: 0, level5: 0 },
      bestScores: {},
      totalMoves: 0,
      totalTimePlayed: 0,
      currentStreak: 0,
      longestStreak: 0,
      perfectGames: 0,
      averageMovesPerGame: 0,
      fastestCompletionTime: 0,
    };
  } catch (error) {
    console.error('Error getting game stats:', error);
    return {
      totalGamesPlayed: 0,
      levelsCompleted: { level1: 0, level2: 0, level3: 0, level4: 0, level5: 0 },
      bestScores: {},
      totalMoves: 0,
      totalTimePlayed: 0,
      currentStreak: 0,
      longestStreak: 0,
      perfectGames: 0,
      averageMovesPerGame: 0,
      fastestCompletionTime: 0,
    };
  }
};

export const saveGameStats = async (stats: GameStats): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.GAME_STATS, JSON.stringify(stats));
  } catch (error) {
    console.error('Error saving game stats:', error);
    throw error;
  }
};

export const updateGameStats = async (levelStats: LevelStats): Promise<void> => {
  try {
    const currentStats = await getGameStats();
    
    // Update level completion count
    const levelKey = `level${levelStats.level}` as keyof typeof currentStats.levelsCompleted;
    currentStats.levelsCompleted[levelKey] += 1;
    
    // Update total stats
    currentStats.totalGamesPlayed += 1;
    currentStats.totalMoves += levelStats.moves;
    currentStats.totalTimePlayed += levelStats.timeTaken;
    
    // Calculate average moves per game
    currentStats.averageMovesPerGame = Math.round(
      currentStats.totalMoves / currentStats.totalGamesPlayed
    );
    
    // Update fastest completion time
    if (currentStats.fastestCompletionTime === 0 || 
        levelStats.timeTaken < currentStats.fastestCompletionTime) {
      currentStats.fastestCompletionTime = levelStats.timeTaken;
    }
    
    // Update perfect games count
    if (levelStats.perfectGame) {
      currentStats.perfectGames += 1;
    }
    
    // Update streak
    const today = new Date().toDateString();
    const lastPlayed = currentStats.lastPlayedDate 
      ? new Date(currentStats.lastPlayedDate).toDateString() 
      : null;
    
    if (lastPlayed === today) {
      // Same day, streak continues
    } else if (lastPlayed) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (lastPlayed === yesterday.toDateString()) {
        // Consecutive day
        currentStats.currentStreak += 1;
      } else {
        // Streak broken
        currentStats.currentStreak = 1;
      }
    } else {
      // First game
      currentStats.currentStreak = 1;
    }
    
    currentStats.lastPlayedDate = new Date().toISOString();
    
    // Update longest streak
    if (currentStats.currentStreak > currentStats.longestStreak) {
      currentStats.longestStreak = currentStats.currentStreak;
    }
    
    // Update best scores (lower moves and time is better)
    const bestScoreKey = `level${levelStats.level}` as keyof typeof currentStats.bestScores;
    const currentBest = currentStats.bestScores[bestScoreKey];
    
    if (!currentBest || 
        levelStats.moves < currentBest.moves || 
        (levelStats.moves === currentBest.moves && levelStats.timeTaken < currentBest.time)) {
      currentStats.bestScores[bestScoreKey] = {
        moves: levelStats.moves,
        time: levelStats.timeTaken,
      };
    }
    
    await saveGameStats(currentStats);
  } catch (error) {
    console.error('Error updating game stats:', error);
    throw error;
  }
};

// Game History Operations
export const getGameHistory = async (): Promise<LevelStats[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.GAME_HISTORY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting game history:', error);
    return [];
  }
};

export const addGameToHistory = async (levelStats: LevelStats): Promise<void> => {
  try {
    const history = await getGameHistory();
    history.unshift(levelStats); // Add to beginning
    
    // Keep only last 20 games
    const trimmedHistory = history.slice(0, 20);
    
    await AsyncStorage.setItem(STORAGE_KEYS.GAME_HISTORY, JSON.stringify(trimmedHistory));
  } catch (error) {
    console.error('Error adding game to history:', error);
    throw error;
  }
};

// Achievements Operations
const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_game',
    title: 'First Steps',
    description: 'Complete your first game',
    icon: '🎮',
    unlocked: false,
  },
  {
    id: 'level_1_master',
    title: 'Level 1 Master',
    description: 'Complete Level 1 ten times',
    icon: '🥉',
    unlocked: false,
    progress: 0,
    maxProgress: 10,
  },
  {
    id: 'level_2_master',
    title: 'Level 2 Master',
    description: 'Complete Level 2 ten times',
    icon: '🥈',
    unlocked: false,
    progress: 0,
    maxProgress: 10,
  },
  {
    id: 'level_3_master',
    title: 'Level 3 Master',
    description: 'Complete Level 3 ten times',
    icon: '🥇',
    unlocked: false,
    progress: 0,
    maxProgress: 10,
  },
  {
    id: 'perfect_game',
    title: 'Flawless Victory',
    description: 'Complete a game with minimum moves',
    icon: '💎',
    unlocked: false,
  },
  {
    id: 'speed_demon',
    title: 'Speed Demon',
    description: 'Complete a level in under 30 seconds',
    icon: '⚡',
    unlocked: false,
  },
  {
    id: 'streak_3',
    title: '3-Day Streak',
    description: 'Play for 3 consecutive days',
    icon: '🔥',
    unlocked: false,
    progress: 0,
    maxProgress: 3,
  },
  {
    id: 'streak_7',
    title: 'Week Warrior',
    description: 'Play for 7 consecutive days',
    icon: '⭐',
    unlocked: false,
    progress: 0,
    maxProgress: 7,
  },
  {
    id: 'centurion',
    title: 'Centurion',
    description: 'Complete 100 games',
    icon: '👑',
    unlocked: false,
    progress: 0,
    maxProgress: 100,
  },
  {
    id: 'memory_master',
    title: 'Memory Master',
    description: 'Complete all 5 levels',
    icon: '🧠',
    unlocked: false,
    progress: 0,
    maxProgress: 5,
  },
];

export const getAchievements = async (): Promise<Achievement[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
    if (data) {
      const stored = JSON.parse(data) as Achievement[];
      // Merge with defaults to handle new achievements
      return DEFAULT_ACHIEVEMENTS.map(defaultAch => {
        const existing = stored.find(a => a.id === defaultAch.id);
        return existing || defaultAch;
      });
    }
    return DEFAULT_ACHIEVEMENTS;
  } catch (error) {
    console.error('Error getting achievements:', error);
    return DEFAULT_ACHIEVEMENTS;
  }
};

export const saveAchievements = async (achievements: Achievement[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
  } catch (error) {
    console.error('Error saving achievements:', error);
    throw error;
  }
};

export const unlockAchievement = async (achievementId: string): Promise<boolean> => {
  try {
    const achievements = await getAchievements();
    const achievement = achievements.find(a => a.id === achievementId);
    
    if (achievement && !achievement.unlocked) {
      achievement.unlocked = true;
      achievement.unlockedAt = new Date().toISOString();
      await saveAchievements(achievements);
      return true; // Newly unlocked
    }
    return false; // Already unlocked or not found
  } catch (error) {
    console.error('Error unlocking achievement:', error);
    return false;
  }
};

export const updateAchievementProgress = async (
  achievementId: string,
  progress: number
): Promise<boolean> => {
  try {
    const achievements = await getAchievements();
    const achievement = achievements.find(a => a.id === achievementId);
    
    if (achievement && !achievement.unlocked) {
      achievement.progress = progress;
      
      if (achievement.maxProgress && progress >= achievement.maxProgress) {
        achievement.unlocked = true;
        achievement.unlockedAt = new Date().toISOString();
        await saveAchievements(achievements);
        return true;
      }
      
      await saveAchievements(achievements);
    }
    return false;
  } catch (error) {
    console.error('Error updating achievement progress:', error);
    return false;
  }
};

export const checkAndUnlockAchievements = async (
  stats: GameStats,
  levelStats: LevelStats
): Promise<string[]> => {
  const newlyUnlocked: string[] = [];
  
  try {
    // First game
    if (stats.totalGamesPlayed === 1) {
      if (await unlockAchievement('first_game')) {
        newlyUnlocked.push('first_game');
      }
    }
    
    // Level masters
    if (await updateAchievementProgress('level_1_master', stats.levelsCompleted.level1)) {
      newlyUnlocked.push('level_1_master');
    }
    if (await updateAchievementProgress('level_2_master', stats.levelsCompleted.level2)) {
      newlyUnlocked.push('level_2_master');
    }
    if (await updateAchievementProgress('level_3_master', stats.levelsCompleted.level3)) {
      newlyUnlocked.push('level_3_master');
    }
    
    // Perfect game
    if (levelStats.perfectGame) {
      if (await unlockAchievement('perfect_game')) {
        newlyUnlocked.push('perfect_game');
      }
    }
    
    // Speed demon
    if (levelStats.timeTaken <= 30) {
      if (await unlockAchievement('speed_demon')) {
        newlyUnlocked.push('speed_demon');
      }
    }
    
    // Streaks
    if (await updateAchievementProgress('streak_3', stats.currentStreak)) {
      newlyUnlocked.push('streak_3');
    }
    if (await updateAchievementProgress('streak_7', stats.currentStreak)) {
      newlyUnlocked.push('streak_7');
    }
    
    // Centurion
    if (await updateAchievementProgress('centurion', stats.totalGamesPlayed)) {
      newlyUnlocked.push('centurion');
    }
    
    // Memory master - check if all 5 levels completed at least once
    const allLevelsCompleted = [
      stats.levelsCompleted.level1,
      stats.levelsCompleted.level2,
      stats.levelsCompleted.level3,
      stats.levelsCompleted.level4,
      stats.levelsCompleted.level5,
    ].filter(count => count > 0).length;
    
    if (await updateAchievementProgress('memory_master', allLevelsCompleted)) {
      newlyUnlocked.push('memory_master');
    }
  } catch (error) {
    console.error('Error checking achievements:', error);
  }
  
  return newlyUnlocked;
};

// Settings Operations
const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  hapticsEnabled: true,
  timerEnabled: true,
  hintsEnabled: true,
  difficulty: 'medium',
};

export const getSettings = async (): Promise<GameSettings> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (data) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
    }
    return DEFAULT_SETTINGS;
  } catch (error) {
    console.error('Error getting settings:', error);
    return DEFAULT_SETTINGS;
  }
};

export const saveSettings = async (settings: GameSettings): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving settings:', error);
    throw error;
  }
};

export const updateSettings = async (updates: Partial<GameSettings>): Promise<void> => {
  try {
    const currentSettings = await getSettings();
    const updatedSettings = { ...currentSettings, ...updates };
    await saveSettings(updatedSettings);
  } catch (error) {
    console.error('Error updating settings:', error);
    throw error;
  }
};

// Level Progress Operations
export const getCurrentLevel = async (): Promise<number> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_LEVEL);
    return data ? parseInt(data, 10) : 1; 
  } catch (error) {
    console.error('Error getting current level:', error);
    return 1;
  }
};

export const saveCurrentLevel = async (level: number): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_LEVEL, level.toString());
  } catch (error) {
    console.error('Error saving current level:', error);
    throw error;
  }
};

// Get highest unlocked level (levels completed + 1)
export const getUnlockedLevel = async (): Promise<number> => {
  try {
    const stats = await getGameStats();
    // Find the highest completed level
    const completedLevels = [
      stats.levelsCompleted.level1 > 0 ? 1 : 0,
      stats.levelsCompleted.level2 > 0 ? 2 : 0,
      stats.levelsCompleted.level3 > 0 ? 3 : 0,
      stats.levelsCompleted.level4 > 0 ? 4 : 0,
      stats.levelsCompleted.level5 > 0 ? 5 : 0,
    ];
    
    const maxCompleted = Math.max(...completedLevels, 0);
    // Unlock next level (or stay at 5 if all completed)
    return Math.min(maxCompleted + 1, 5);
  } catch (error) {
    console.error('Error getting unlocked level:', error);
    return 1; // Default to level 1
  }
};

// Clear all data (for testing or reset)
export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.USER_PROFILE,
      STORAGE_KEYS.GAME_STATS,
      STORAGE_KEYS.GAME_HISTORY,
      STORAGE_KEYS.ACHIEVEMENTS,
      STORAGE_KEYS.SETTINGS,
      STORAGE_KEYS.CURRENT_LEVEL,
    ]);
  } catch (error) {
    console.error('Error clearing data:', error);
    throw error;
  }
};

