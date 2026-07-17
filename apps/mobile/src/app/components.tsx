import { spacing } from '@pmpgenius/design-tokens';
import { useState } from 'react';
import { View } from 'react-native';

import { BookmarkIcon, CalendarIcon } from '../components/icons';
import {
  AnswerOption,
  Badge,
  Button,
  Card,
  Checkbox,
  Chip,
  FAB,
  IconButton,
  Radio,
  SegmentedControl,
  Screen,
  Switch,
  Text,
  TextField,
} from '../components/ui';
import { useTheme } from '../theme/ThemeProvider';

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const { colors } = useTheme();
  return (
    <View style={{ marginBottom: spacing[6] }}>
      <Text
        variant="eyebrow"
        color={colors.accentText}
        style={{ marginBottom: spacing[3] }}
      >
        {title}
      </Text>
      {children}
    </View>
  );
}

export default function ComponentsScreen() {
  const { colors, mode, toggle } = useTheme();
  const [seg, setSeg] = useState('Learn');
  const [sw, setSw] = useState(true);
  const [check, setCheck] = useState(true);
  const [radio, setRadio] = useState('a');
  const [email, setEmail] = useState('name@work');

  return (
    <Screen scroll>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: spacing[5],
        }}
      >
        <Text variant="h1">Components</Text>
        <Button
          label={mode === 'dark' ? 'Light' : 'Dark'}
          variant="tertiary"
          size="sm"
          onPress={toggle}
        />
      </View>

      <Section title="BUTTONS">
        <View style={{ gap: spacing[2] + 2 }}>
          <Button
            label="Start session"
            variant="primary"
            fullWidth
            onPress={() => {}}
          />
          <Button
            label="Secondary"
            variant="secondary"
            fullWidth
            onPress={() => {}}
          />
          <Button
            label="Tertiary · outline"
            variant="tertiary"
            fullWidth
            onPress={() => {}}
          />
          <View style={{ flexDirection: 'row', gap: spacing[2] + 2 }}>
            <Button
              label="Amber CTA"
              variant="amber"
              onPress={() => {}}
              style={{ flex: 1 }}
              fullWidth
            />
            <Button
              label="Delete"
              variant="danger"
              onPress={() => {}}
              style={{ flex: 1 }}
              fullWidth
            />
          </View>
          <View
            style={{
              flexDirection: 'row',
              gap: spacing[2] + 2,
              alignItems: 'center',
            }}
          >
            <Button
              label="Loading"
              variant="primary"
              loading
              onPress={() => {}}
            />
            <Button
              label="Disabled"
              variant="primary"
              disabled
              onPress={() => {}}
            />
            <Button label="Text" variant="text" size="sm" onPress={() => {}} />
          </View>
        </View>
      </Section>

      <Section title="ICON · FAB">
        <View
          style={{
            flexDirection: 'row',
            gap: spacing[3],
            alignItems: 'center',
          }}
        >
          <IconButton
            icon={<BookmarkIcon color={colors.textSecondary} size={20} />}
            accessibilityLabel="Bookmark"
          />
          <IconButton
            variant="subtle"
            icon={<CalendarIcon color={colors.brandHover} size={20} />}
            accessibilityLabel="Calendar"
          />
          <View style={{ flex: 1 }} />
          <FAB accessibilityLabel="Add" onPress={() => {}} />
        </View>
      </Section>

      <Section title="SELECTION CONTROLS">
        <Card>
          <View style={{ marginBottom: spacing[4] }}>
            <SegmentedControl
              options={['Learn', 'Practice', 'Review']}
              value={seg}
              onChange={setSeg}
            />
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: spacing[3],
            }}
          >
            <Text variant="small" color={colors.textPrimary}>
              Daily reminder
            </Text>
            <Switch
              value={sw}
              onValueChange={setSw}
              accessibilityLabel="Daily reminder"
            />
          </View>
          <View style={{ flexDirection: 'row', gap: spacing[5] }}>
            <Checkbox checked={check} onChange={setCheck} label="Checkbox" />
            <Radio
              selected={radio === 'a'}
              onSelect={() => setRadio('a')}
              label="Radio"
            />
          </View>
        </Card>
      </Section>

      <Section title="CHIPS · BADGES">
        <View
          style={{
            flexDirection: 'row',
            gap: spacing[2],
            flexWrap: 'wrap',
            marginBottom: spacing[3],
          }}
        >
          <Chip label="People" selected onPress={() => {}} />
          <Chip label="Process" onPress={() => {}} />
          <Chip label="Business" onPress={() => {}} />
        </View>
        <View
          style={{ flexDirection: 'row', gap: spacing[2], flexWrap: 'wrap' }}
        >
          <Badge tone="success" label="Correct" />
          <Badge tone="warning" label="12 due" />
          <Badge tone="danger" label="Weak area" />
          <Badge tone="dark" label="🔥 7-day" />
          <Badge tone="brand" label="New" />
        </View>
      </Section>

      <Section title="TEXT FIELD">
        <View style={{ gap: spacing[3] }}>
          <TextField
            label="Hours per week"
            value="6–8 hours / week"
            onChangeText={() => {}}
            helperText="Helper text sits here"
          />
          <TextField
            label="Email"
            value={email}
            onChangeText={setEmail}
            error="Enter a valid email address"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>
      </Section>

      <Section title="ANSWER OPTIONS">
        <View style={{ gap: spacing[2] + 1 }}>
          <AnswerOption
            letter="A"
            text="Escalate to the sponsor"
            state="idle"
          />
          <AnswerOption
            letter="B"
            text="Assess impact first"
            state="selected"
          />
          <AnswerOption
            letter="C"
            text="Assess impact first · Correct"
            state="correct"
          />
          <AnswerOption
            letter="D"
            text="Escalate now · Incorrect"
            state="incorrect"
          />
        </View>
      </Section>
    </Screen>
  );
}
