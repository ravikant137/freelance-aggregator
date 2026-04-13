import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Home, Briefcase, CheckCircle, Sparkles, User, LucideIcon } from 'lucide-react-native';

const { width } = Dimensions.get('window');

// Map route names to Lucide icons
const ICONS: Record<string, LucideIcon> = {
  Home: Home,
  Jobs: Briefcase,
  Applications: CheckCircle,
  AI: Sparkles,
  Profile: User,
};

export function BottomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;
          const Icon = ICONS[route.name] || Home;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              // The `merge: true` option makes sure that the params inside the tab screen are preserved
              navigation.navigate({ name: route.name, merge: true } as any);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={styles.tabItem}
              activeOpacity={0.7}
            >
              {/* Dynamic Icon Wrapper for Active State Glow */}
              <View style={[styles.iconContainer, isFocused && styles.iconContainerFocused]}>
                <Icon
                  stroke={isFocused ? '#A855F7' : '#94A3B8'} // Purple Pulse vs Inactive Slate
                  width={24}
                  height={24}
                  strokeWidth={isFocused ? 2.5 : 2}
                  style={isFocused && styles.iconGlow}
                />
              </View>
              <Text style={[styles.label, isFocused && styles.labelFocused]}>
                {label as string}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 30, // Elevated off the bottom of the screen
    left: 20,
    right: 20,
    backgroundColor: 'transparent',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#1A1C23', // Midnight Gray / Glassmorphism base
    borderRadius: 36, // Fully pill-shaped
    height: 76,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    shadowColor: '#6366F1', // Indigo Neon Glow
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 15, // Android shadow
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)', // Subtle top border edge reflection
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: 10,
  },
  iconContainer: {
    padding: 8,
    borderRadius: 20, // Circular backing
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainerFocused: {
    backgroundColor: 'rgba(168, 85, 247, 0.15)', // Purple pulse background when active
  },
  iconGlow: {
    shadowColor: '#A855F7',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  label: {
    fontSize: 11,
    color: '#94A3B8', // Text Secondary
    marginTop: 4,
    fontFamily: 'Inter-Medium', // Assuming Inter font is loaded
  },
  labelFocused: {
    color: '#A855F7',
    fontFamily: 'Inter-Bold',
  },
});
