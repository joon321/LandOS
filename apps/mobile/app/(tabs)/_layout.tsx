import { designTokens } from '@landos/config';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';

const tabIcon = (symbol: string) =>
  function TabIcon({ color }: { color: string }) {
    return <Text style={{ color, fontSize: 18 }}>{symbol}</Text>;
  };

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: designTokens.color.primary,
        tabBarInactiveTintColor: designTokens.color.muted,
        tabBarStyle: { borderTopColor: designTokens.color.border },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ tabBarIcon: tabIcon('◉'), title: 'Today' }}
      />
      <Tabs.Screen
        name="inbox"
        options={{ tabBarIcon: tabIcon('▣'), title: 'Inbox' }}
      />
      <Tabs.Screen
        name="properties"
        options={{ tabBarIcon: tabIcon('⌂'), title: 'Properties' }}
      />
      <Tabs.Screen
        name="maintenance"
        options={{ tabBarIcon: tabIcon('◇'), title: 'Maintenance' }}
      />
      <Tabs.Screen
        name="assistant"
        options={{ tabBarIcon: tabIcon('✦'), title: 'Assistant' }}
      />
    </Tabs>
  );
}
