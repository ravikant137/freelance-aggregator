import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StatusBar } from 'react-native';

// Import our custom screens
import { LoginScreen } from './src/screens/LoginScreen';
import { RegisterScreen } from './src/screens/RegisterScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { ProposalScreen } from './src/screens/ProposalScreen';
import { BottomTabBar } from './src/navigation/BottomTabBar';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Placeholder screens for tabs we haven't built out fully yet
const DummyScreen = ({ name }: { name: string }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0B0C10' }}>
    <Text style={{ color: '#F8FAFC', fontSize: 24, fontWeight: '700' }}>{name} Tab</Text>
    <Text style={{ color: '#94A3B8', marginTop: 10 }}>Coming Soon...</Text>
  </View>
);

function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Jobs" children={() => <DummyScreen name="Jobs Explorer" />} />
      <Tab.Screen name="Applications" children={() => <DummyScreen name="App Tracker" />} />
      <Tab.Screen name="AI" children={() => <DummyScreen name="AI Career Coach" />} />
      <Tab.Screen name="Profile" children={() => <DummyScreen name="Profile Settings" />} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    // Set the overall background to Dark Theme to prevent flash-of-white
    <NavigationContainer theme={{ ...DarkTheme, colors: { ...DarkTheme.colors, background: '#0B0C10' } }}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0C10" />
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{ 
          headerShown: false,
          contentStyle: { backgroundColor: '#0B0C10' }
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        {/* MainTabs is the home structure which holds our Bottom Tab Bar */}
        <Stack.Screen name="MainTabs" component={MainTabs} />
        {/* Proposal Screen floats on top of the tabs when triggered */}
        <Stack.Screen 
          name="Proposal" 
          component={ProposalScreen} 
          options={{ presentation: 'modal' }} // iOS style modal slide-up
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
