import { Pressable, Text, TextInput } from 'react-native';

import { Card, Screen, sharedStyles } from '@/src/components/Screen';

export default function AssistantScreen() {
  return (
    <Screen eyebrow="Grounded in your property memory" title="Assistant">
      <Card>
        <Text style={sharedStyles.cardTitle}>What needs attention today?</Text>
        <Text style={sharedStyles.body}>
          This is a static shell. Production AI is intentionally not connected.
        </Text>
      </Card>
      <TextInput
        accessibilityLabel="Ask LandOS"
        placeholder="Ask about a property or upload a source…"
        style={{ ...sharedStyles.body, minHeight: 52 }}
      />
      <Pressable accessibilityRole="button" style={sharedStyles.button}>
        <Text style={sharedStyles.buttonText}>Send</Text>
      </Pressable>
    </Screen>
  );
}
