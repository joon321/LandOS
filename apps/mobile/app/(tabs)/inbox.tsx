import { Pressable, Text } from 'react-native';

import { Card, Screen, sharedStyles } from '@/src/components/Screen';
import { reviewItems } from '@/src/data/mock-data';

export default function InboxScreen() {
  return (
    <Screen
      eyebrow="Capture and review"
      title="Inbox"
      trailing={
        <Pressable accessibilityRole="button" style={sharedStyles.button}>
          <Text style={sharedStyles.buttonText}>Capture</Text>
        </Pressable>
      }
    >
      {reviewItems.map((item) => (
        <Card key={item.id}>
          <Text style={sharedStyles.cardTitle}>{item.title}</Text>
          <Text style={sharedStyles.body}>
            {item.sourceLabel} · {Math.round(item.confidence * 100)}% confidence
          </Text>
        </Card>
      ))}
    </Screen>
  );
}
