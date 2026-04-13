import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, SafeAreaView } from 'react-native';

const MOCK_JOBS = [
  {
    id: '1',
    title: 'Senior React Native Developer Needed',
    platform: 'UPWORK',
    matchScore: 95,
    budgetMin: 50,
    budgetMax: 80,
    skills: ['React Native', 'TypeScript', 'Expo']
  },
  {
    id: '2',
    title: 'Full Stack Node.js Engineer',
    platform: 'LINKEDIN',
    matchScore: 88,
    budgetMin: 80,
    budgetMax: 120,
    skills: ['Node.js', 'AWS', 'MongoDB']
  },
  {
    id: '3',
    title: 'FastAPI / Python AI Specialist',
    platform: 'UPWORK',
    matchScore: 92,
    budgetMin: 70,
    budgetMax: 100,
    skills: ['Python', 'FastAPI', 'LangChain']
  }
];

export function HomeScreen({ navigation }: any) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial API fetch for AI curated jobs
    setTimeout(() => {
      setLoading(false);
    }, 1200);
  }, []);

  const renderJobCard = ({ item }: { item: typeof MOCK_JOBS[0] }) => (
    <TouchableOpacity 
      style={styles.cardContainer}
      activeOpacity={0.9}
      onPress={() => navigation.navigate('Proposal', { job: item })}
    >
      <View style={styles.cardHeader}>
        <View style={styles.platformBadge}>
          <Text style={styles.platformText}>{item.platform}</Text>
        </View>
        <View style={styles.scoreBadge}>
          <Text style={styles.scoreText}>{item.matchScore}% Match</Text>
        </View>
      </View>
      
      <Text style={styles.jobTitle}>{item.title}</Text>
      
      <View style={styles.skillsContainer}>
        {item.skills.map((skill) => (
          <View key={skill} style={styles.skillChip}>
            <Text style={styles.skillText}>{skill}</Text>
          </View>
        ))}
      </View>

      <View style={styles.cardFooter}>
        <Text style={styles.budgetText}>${item.budgetMin} - ${item.budgetMax} / hr</Text>
        <TouchableOpacity 
          style={styles.generateButton}
          onPress={() => navigation.navigate('Proposal', { job: item })}
        >
          <Text style={styles.generateButtonText}>🚀 AI Apply</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.greetingText}>Welcome back, Alex</Text>
          <Text style={styles.headerTitle}>Your AI Summary</Text>
        </View>

        <Text style={styles.sectionTitle}>✨ Curated Matches</Text>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#A855F7" />
            <Text style={styles.loadingText}>Calibrating neural matches...</Text>
          </View>
        ) : (
          <FlatList
            data={MOCK_JOBS}
            keyExtractor={(item) => item.id}
            renderItem={renderJobCard}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0B0C10',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 20,
    marginBottom: 30,
  },
  greetingText: {
    fontSize: 16,
    color: '#94A3B8',
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#F8FAFC',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    color: '#94A3B8',
    fontSize: 14,
  },
  listContent: {
    paddingBottom: 100, // Space for Bottom Tab Bar
  },
  cardContainer: {
    backgroundColor: '#1A1C23',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#252830',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  platformBadge: {
    backgroundColor: '#252830',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  platformText: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  scoreBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderColor: 'rgba(16, 185, 129, 0.2)',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  scoreText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '700',
  },
  jobTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 16,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  skillChip: {
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  skillText: {
    color: '#818CF8',
    fontSize: 12,
    fontWeight: '600',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#252830',
    paddingTop: 16,
  },
  budgetText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '600',
  },
  generateButton: {
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  generateButtonText: {
    color: '#0B0C10',
    fontSize: 14,
    fontWeight: '700',
  },
});
