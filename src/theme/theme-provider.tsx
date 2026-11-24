import { vars } from 'nativewind';
import { createContext, useContext, type ReactNode } from 'react';
import { View } from 'react-native';

import { colors, cssVariables, type ColorScheme, type ColorToken } from './tokens';

// The app is light-mode only. tokens.json keeps the dark values in case that changes later.
const SCHEME: ColorScheme = 'light';
const themeVars = vars(cssVariables(SCHEME));

type ThemeValue = {
  scheme: ColorScheme;
  /** Raw hex colours, e.g. `theme.colors['icon/primary']`. */
  colors: Record<ColorToken, string>;
};

const value: ThemeValue = { scheme: SCHEME, colors: colors[SCHEME] };
const ThemeContext = createContext<ThemeValue>(value);

/**
 * Exposes the colour tokens:
 * - to Tailwind classes (via CSS variables), e.g. `bg-surface`, `text-fg-secondary`
 * - to code, via `useTheme()`, for props that need a raw colour (icons, maps).
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeContext.Provider value={value}>
      <View style={[{ flex: 1 }, themeVars]}>{children}</View>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
