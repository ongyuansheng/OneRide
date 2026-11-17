import { vars } from 'nativewind';
import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme, View } from 'react-native';

import { colors, cssVariables, type ColorScheme, type ColorToken } from './tokens';

const themeVars = {
  light: vars(cssVariables('light')),
  dark: vars(cssVariables('dark')),
};

type ThemeValue = {
  scheme: ColorScheme;
  /** Raw hex colours for the current scheme, e.g. `theme.colors['icon/primary']`. */
  colors: Record<ColorToken, string>;
};

const ThemeContext = createContext<ThemeValue>({ scheme: 'light', colors: colors.light });

/**
 * Follows the phone's light/dark setting and exposes the matching tokens:
 * - to Tailwind classes (via CSS variables), e.g. `bg-surface`, `text-fg-secondary`
 * - to code, via `useTheme()`, for props that need a raw colour (icons, maps).
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const scheme: ColorScheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const value = useMemo(() => ({ scheme, colors: colors[scheme] }), [scheme]);

  return (
    <ThemeContext.Provider value={value}>
      <View style={[{ flex: 1 }, themeVars[scheme]]}>{children}</View>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
