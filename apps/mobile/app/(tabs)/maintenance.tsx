import { Text } from 'react-native';

import { Card, Screen, sharedStyles } from '@/src/components/Screen';

export default function MaintenanceScreen() {
  return (
    <Screen eyebrow="Operations" title="Maintenance">
      <Card>
        <Text style={sharedStyles.cardTitle}>Leaking kitchen sink</Text>
        <Text style={sharedStyles.body}>
          AI suggests medium urgency · 124 Oak Street, Unit 3B
        </Text>
      </Card>
      <Card>
        <Text style={sharedStyles.cardTitle}>Heating inspection</Text>
        <Text style={sharedStyles.body}>Scheduled · 88 Cedar Avenue</Text>
      </Card>
    </Screen>
  );
}
