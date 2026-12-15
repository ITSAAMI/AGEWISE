import { NativeTabs } from 'expo-router/native-tabs';

import { MinimalPalette } from '@/constants/minimal-theme';

export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={MinimalPalette.surface}
      indicatorColor={MinimalPalette.blueSoft}
      tintColor={MinimalPalette.bluePrimary}
      labelStyle={{
        default: { color: MinimalPalette.inkMuted },
        selected: { color: MinimalPalette.bluePrimary },
      }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Discover</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="about">
        <NativeTabs.Trigger.Label>About</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
