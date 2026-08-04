import { Text, View } from 'react-native';

import { Card, Screen, sharedStyles } from '@/src/components/Screen';
import { dailyPriorities } from '@/src/data/mock-data';

export default function TodayScreen() {
  return (
    <Screen eyebrow="Monday, August 3" title="Good morning">
      <Card>
        <Text style={sharedStyles.cardTitle}>Your daily brief</Text>
        <Text style={sharedStyles.body}>
          Two items need review. One maintenance request may need action today.
        </Text>
      </Card>
      <Text style={sharedStyles.sectionTitle}>Priorities</Text>
      {dailyPriorities.map((priority) => (
        <Card key={priority.id}>
          <View>
            <Text style={sharedStyles.cardTitle}>{priority.label}</Text>
            <Text style={sharedStyles.body}>{priority.priority} priority</Text>
          </View>
        </Card>
      ))}
    </Screen>
  );
}
