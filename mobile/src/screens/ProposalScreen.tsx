import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, SafeAreaView } from 'react-native';

export function ProposalScreen({ route, navigation }: any) {
  // Gracefully fallback if route params are missing
  const job = route?.params?.job || { title: "Freelance Position" };
  
  const [tone, setTone] = useState<'Friendly' | 'Professional' | 'Assertive'>('Professional');
  const [generating, setGenerating] = useState(true);
  const [proposal, setProposal] = useState('');

  // Simulated AI Generation Cycle
  useEffect(() => {
    generateAIProposal(tone);
  }, [tone]);

  const generateAIProposal = (selectedTone: string) => {
    setGenerating(true);
    setProposal('');
    
    // Simulate FastAPI LangChain network call
    setTimeout(() => {
      const mockResult = `Hi there,\n\nI noticed you are looking for an expert for the ${job.title} role. With over 5 years of specialized experience in exactly this stack, I am highly confident I can deliver extremely robust results swiftly.\n\nCould we jump on a quick 10-minute call to discuss your exact timeline and requirements?\n\nBest regards, Alex`;
      
      setProposal(mockResult);
      setGenerating(false);
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>AI Pitch Editor</Text>
          <View style={styles.placeholderBox} />
        </View>

        {/* Status Area */}
        <View style={styles.statusBox}>
          <Text style={styles.jobTargetText}>Target: {job.title}</Text>
        </View>

        {/* Tone Selector */}
        <View style={styles.toneContainer}>
          <Text style={styles.toneLabel}>Adjust AI Tone:</Text>
          <View style={styles.toneChips}>
            {['Friendly', 'Professional', 'Assertive'].map((t) => (
              <TouchableOpacity 
                key={t}
                style={[styles.toneChip, tone === t && styles.toneChipActive]}
                onPress={() => setTone(t as any)}
                disabled={generating}
              >
                <Text style={[styles.toneText, tone === t && styles.toneTextActive]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Editor Area */}
        <View style={styles.editorContainer}>
          {generating ? (
            <View style={styles.generatingState}>
              <ActivityIndicator size="large" color="#A855F7" />
              <Text style={styles.generatingText}>Drafting your perfect pitch...</Text>
            </View>
          ) : (
            <TextInput
              style={styles.textInput}
              multiline
              value={proposal}
              onChangeText={setProposal}
              textAlignVertical="top"
            />
          )}
        </View>

        {/* Floating Action CTA */}
        <TouchableOpacity 
          style={[styles.applyButton, generating && styles.applyButtonDisabled]}
          disabled={generating}
        >
          <Text style={styles.applyButtonText}>Copy & Apply Now</Text>
        </TouchableOpacity>
        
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 20,
  },
  backButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#1A1C23',
  },
  backButtonText: {
    color: '#94A3B8',
    fontWeight: '600',
  },
  headerTitle: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: '700',
  },
  placeholderBox: {
    width: 60,
  },
  statusBox: {
    backgroundColor: '#1A1C23',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#252830',
    marginBottom: 24,
  },
  jobTargetText: {
    color: '#A855F7',
    fontWeight: '700',
    fontSize: 16,
  },
  toneContainer: {
    marginBottom: 24,
  },
  toneLabel: {
    color: '#94A3B8',
    marginBottom: 12,
    fontSize: 14,
    fontWeight: '600',
  },
  toneChips: {
    flexDirection: 'row',
    gap: 12,
  },
  toneChip: {
    backgroundColor: '#1A1C23',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#252830',
  },
  toneChipActive: {
    backgroundColor: 'rgba(99, 102, 241, 0.15)',
    borderColor: '#6366F1',
  },
  toneText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '600',
  },
  toneTextActive: {
    color: '#818CF8',
  },
  editorContainer: {
    flex: 1,
    backgroundColor: '#1A1C23',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#252830',
    marginBottom: 30,
    overflow: 'hidden',
  },
  generatingState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  generatingText: {
    marginTop: 20,
    color: '#A855F7',
    fontWeight: '600',
  },
  textInput: {
    flex: 1,
    color: '#F8FAFC',
    fontSize: 16,
    lineHeight: 24,
    padding: 24,
  },
  applyButton: {
    backgroundColor: '#6366F1',
    borderRadius: 999,
    paddingVertical: 20,
    alignItems: 'center',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    marginBottom: 20,
  },
  applyButtonDisabled: {
    backgroundColor: '#252830',
    shadowOpacity: 0,
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
