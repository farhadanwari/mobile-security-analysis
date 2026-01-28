import {
    GameStats,
    getGameHistory,
    getGameStats,
    getUserProfile,
    LevelStats,
    UserProfile,
} from '@/utils/storage';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Image, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';

type ExtendedUserProfile = UserProfile & {
  avatarUri?: string | null;
};

export default function DashboardScreen() {
  const router = useRouter();
  const [profile, setProfile] = useState<ExtendedUserProfile | null>(null);
  const [stats, setStats] = useState<GameStats | null>(null);
  const [history, setHistory] = useState<LevelStats[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Load dashboard data whenever the screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadDashboardData();
    }, [])
  );

  const loadDashboardData = async () => {
    try {
      const [userProfile, gameStats, gameHistory] = await Promise.all([
        getUserProfile(),
        getGameStats(),
        getGameHistory(),
      ]);

      setProfile(userProfile as ExtendedUserProfile);
      setStats(gameStats);
      setHistory(gameHistory);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadDashboardData();
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading dashboard...</Text>
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateEmoji}>👤</Text>
          <Text style={styles.emptyStateTitle}>No Profile Yet</Text>
          <Text style={styles.emptyStateText}>
            Create your player profile to start tracking your game progress!
          </Text>
          <Pressable
            style={styles.createProfileButton}
            onPress={() => router.push('/(tabs)/profile')}
          >
            <Text style={styles.createProfileButtonText}>Create Profile</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* User Header */}
      <View style={styles.header}>
        {profile.avatarUri ? (
          <Image source={{ uri: profile.avatarUri }} style={styles.avatarImage} />
        ) : (
          <Text style={styles.avatar}>{profile.avatarEmoji || '🎮'}</Text>
        )}
        <View style={styles.headerInfo}>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.userName}>{profile.name}!</Text>
        </View>
      </View>

      {/* Stats Overview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 Your Stats</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{stats?.totalGamesPlayed || 0}</Text>
            <Text style={styles.statLabel}>Games Played</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{stats?.totalMoves || 0}</Text>
            <Text style={styles.statLabel}>Total Moves</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {formatTime(stats?.totalTimePlayed || 0)}
            </Text>
            <Text style={styles.statLabel}>Time Played</Text>
          </View>
        </View>
      </View>

      {/* Level Completions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏆 Levels Completed</Text>
        <View style={styles.levelsGrid}>
          <View style={styles.levelCard}>
            <Text style={styles.levelEmoji}>🥉</Text>
            <Text style={styles.levelNumber}>Level 1</Text>
            <Text style={styles.levelCount}>
              {stats?.levelsCompleted.level1 || 0} times
            </Text>
          </View>
          <View style={styles.levelCard}>
            <Text style={styles.levelEmoji}>🥈</Text>
            <Text style={styles.levelNumber}>Level 2</Text>
            <Text style={styles.levelCount}>
              {stats?.levelsCompleted.level2 || 0} times
            </Text>
          </View>
          <View style={styles.levelCard}>
            <Text style={styles.levelEmoji}>🥇</Text>
            <Text style={styles.levelNumber}>Level 3</Text>
            <Text style={styles.levelCount}>
              {stats?.levelsCompleted.level3 || 0} times
            </Text>
          </View>
        </View>
      </View>

      {/* Best Scores */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⭐ Best Scores</Text>
        {stats?.bestScores.level1 && (
          <View style={styles.bestScoreCard}>
            <View style={styles.bestScoreHeader}>
              <Text style={styles.bestScoreLevel}>Level 1</Text>
              <Text style={styles.bestScoreBadge}>🎯</Text>
            </View>
            <View style={styles.bestScoreStats}>
              <Text style={styles.bestScoreText}>
                {stats.bestScores.level1.moves} moves
              </Text>
              <Text style={styles.bestScoreSeparator}>•</Text>
              <Text style={styles.bestScoreText}>
                {formatTime(stats.bestScores.level1.time)}
              </Text>
            </View>
          </View>
        )}
        {stats?.bestScores.level2 && (
          <View style={styles.bestScoreCard}>
            <View style={styles.bestScoreHeader}>
              <Text style={styles.bestScoreLevel}>Level 2</Text>
              <Text style={styles.bestScoreBadge}>🌟</Text>
            </View>
            <View style={styles.bestScoreStats}>
              <Text style={styles.bestScoreText}>
                {stats.bestScores.level2.moves} moves
              </Text>
              <Text style={styles.bestScoreSeparator}>•</Text>
              <Text style={styles.bestScoreText}>
                {formatTime(stats.bestScores.level2.time)}
              </Text>
            </View>
          </View>
        )}
        {stats?.bestScores.level3 && (
          <View style={styles.bestScoreCard}>
            <View style={styles.bestScoreHeader}>
              <Text style={styles.bestScoreLevel}>Level 3</Text>
              <Text style={styles.bestScoreBadge}>💎</Text>
            </View>
            <View style={styles.bestScoreStats}>
              <Text style={styles.bestScoreText}>
                {stats.bestScores.level3.moves} moves
              </Text>
              <Text style={styles.bestScoreSeparator}>•</Text>
              <Text style={styles.bestScoreText}>
                {formatTime(stats.bestScores.level3.time)}
              </Text>
            </View>
          </View>
        )}
        {!stats?.bestScores.level1 &&
          !stats?.bestScores.level2 &&
          !stats?.bestScores.level3 && (
            <Text style={styles.emptyText}>Complete levels to see your best scores!</Text>
          )}
      </View>

      {/* Recent History */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📜 Recent Games</Text>
        {history.length > 0 ? (
          history.slice(0, 10).map((game, index) => (
            <View key={index} style={styles.historyCard}>
              <View style={styles.historyHeader}>
                <Text style={styles.historyLevel}>Level {game.level}</Text>
                <Text style={styles.historyTime}>{formatDate(game.completedAt)}</Text>
              </View>
              <View style={styles.historyStats}>
                <Text style={styles.historyStatText}>{game.moves} moves</Text>
                <Text style={styles.historySeparator}>•</Text>
                <Text style={styles.historyStatText}>{formatTime(game.timeTaken)}</Text>
              </View>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>No games played yet. Start playing!</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 50,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyStateEmoji: {
    fontSize: 80,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  createProfileButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
  },
  createProfileButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatar: {
    fontSize: 40,
    marginRight: 16,
  },
  avatarImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 16,
    backgroundColor: '#e0e0e0',
  },
  headerInfo: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 14,
    color: '#999',
  },
  userName: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#4CAF50',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
  levelsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  levelCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  levelEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  levelNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  levelCount: {
    fontSize: 12,
    color: '#999',
  },
  bestScoreCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  bestScoreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  bestScoreLevel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  bestScoreBadge: {
    fontSize: 20,
  },
  bestScoreStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bestScoreText: {
    fontSize: 14,
    color: '#666',
  },
  bestScoreSeparator: {
    fontSize: 14,
    color: '#ccc',
    marginHorizontal: 8,
  },
  historyCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  historyLevel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  historyTime: {
    fontSize: 12,
    color: '#999',
  },
  historyStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  historyStatText: {
    fontSize: 14,
    color: '#666',
  },
  historySeparator: {
    fontSize: 14,
    color: '#ccc',
    marginHorizontal: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
});
