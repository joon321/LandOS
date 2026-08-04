import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

describe('React Native testing foundation', () => {
  it('renders a native component', () => {
    render(<Text>LandOS</Text>);
    expect(screen.getByText('LandOS')).toBeTruthy();
  });
});
