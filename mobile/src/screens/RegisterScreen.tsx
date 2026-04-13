import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';

export function RegisterScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Developer');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    // Simulate FastAPI backend registration
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('MainTabs'); 
    }, 1500);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Supercharge your freelance career with AI-driven job parsing & proposals.</Text>
      </View>

      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          placeholderTextColor="#94A3B8"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Create a Password"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        
        {/* Mock Role Selector instead of a full dropdown for simplicity */}
        <View style={styles.roleContainer}>
          <Text style={styles.roleLabel}>I identify mostly as a: {role}</Text>
          <View style={styles.roleChips}>
            {['Developer', 'Designer', 'Marketer'].map((r) => (
              <TouchableOpacity 
                key={r} 
                style={[styles.chip, role === r && styles.chipActive]}
                onPress={() => setRole(r)}
              >
                 <Text style={[styles.chipText, role === r && styles.chipTextActive]}>{r}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity 
          style={styles.registerButton} 
          onPress={handleRegister}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.registerButtonText}>Create Free Account</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.footerContainer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.loginText}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0C10',
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  headerContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#94A3B8',
    lineHeight: 24,
  },
  formContainer: {
    gap: 16,
  },
  input: {
    backgroundColor: '#1A1C23',
    borderRadius: 16,
    padding: 18,
    color: '#F8FAFC',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#252830',
  },
  roleContainer: {
    marginTop: 8,
    marginBottom: 16,
  },
  roleLabel: {
    color: '#94A3B8',
    marginBottom: 12,
    fontSize: 14,
  },
  roleChips: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    backgroundColor: '#1A1C23',
    borderWidth: 1,
    borderColor: '#252830',
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  chipActive: {
    backgroundColor: 'rgba(168, 85, 247, 0.1)',
    borderColor: '#A855F7',
  },
  chipText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#A855F7',
  },
  registerButton: {
    backgroundColor: '#10B981', // Emerald for positive conversion
    borderRadius: 9999,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    marginTop: 8,
  },
  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    color: '#94A3B8',
    fontSize: 15,
  },
  loginText: {
    color: '#6366F1',
    fontSize: 15,
    fontWeight: '700',
  },
});
