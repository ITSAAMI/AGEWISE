import { DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import { MinimalPalette } from '@/constants/minimal-theme';

SplashScreen.preventAutoHideAsync();

const AgewiseTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: MinimalPalette.bluePrimary,
    background: MinimalPalette.canvasSubtle,
    card: MinimalPalette.surface,
    text: MinimalPalette.ink,
    border: MinimalPalette.border,
  },
};

export default function TabLayout() {
  return (
    <ThemeProvider value={AgewiseTheme}>
      <StatusBar style="dark" />
      <AnimatedSplashOverlay />
      <AppTabs />
    </ThemeProvider>
  );
}
