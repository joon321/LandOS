import { Text } from 'react-native';

import { Card, Screen, sharedStyles } from '@/src/components/Screen';
import { properties } from '@/src/data/mock-data';

export default function PropertiesScreen() {
  return (
    <Screen eyebrow="Property memory" title="Properties">
      {properties.map((property) => (
        <Card key={property.id}>
          <Text style={sharedStyles.cardTitle}>{property.name}</Text>
          <Text style={sharedStyles.body}>{property.units} units</Text>
        </Card>
      ))}
    </Screen>
  );
}
