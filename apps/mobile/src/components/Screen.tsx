import { designTokens } from '@landos/config';
import type { PropsWithChildren, ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ScreenProps extends PropsWithChildren {
  eyebrow?: string;
  title: string;
  trailing?: ReactNode;
}

export function Screen({ children, eyebrow, title, trailing }: ScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={styles.heading}>
            {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
            <Text style={styles.title}>{title}</Text>
          </View>
          {trailing}
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Card({ children }: PropsWithChildren) {
  return <View style={styles.card}>{children}</View>;
}

export const sharedStyles = StyleSheet.create({
  body: { color: designTokens.color.muted, fontSize: 15, lineHeight: 22 },
  button: {
    alignItems: 'center',
    backgroundColor: designTokens.color.primary,
    borderRadius: designTokens.radius.control,
    paddingHorizontal: designTokens.spacing.md,
    paddingVertical: 12,
  },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  cardTitle: {
    color: designTokens.color.text,
    fontSize: 17,
    fontWeight: '700',
  },
  sectionTitle: {
    color: designTokens.color.text,
    fontSize: 20,
    fontWeight: '700',
    marginTop: designTokens.spacing.sm,
  },
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: designTokens.color.border,
    borderRadius: designTokens.radius.card,
    borderWidth: 1,
    gap: designTokens.spacing.sm,
    padding: designTokens.spacing.md,
  },
  content: {
    backgroundColor: designTokens.color.background,
    gap: designTokens.spacing.md,
    padding: designTokens.spacing.md,
    paddingBottom: designTokens.spacing.xl,
  },
  eyebrow: {
    color: designTokens.color.primary,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heading: { gap: designTokens.spacing.xs },
  safeArea: { backgroundColor: designTokens.color.background, flex: 1 },
  title: { color: designTokens.color.text, fontSize: 30, fontWeight: '800' },
});
