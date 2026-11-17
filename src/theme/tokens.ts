import type { TextStyle } from 'react-native';

import raw from './tokens.json';

type Primitive = keyof typeof raw.primitives;
export type ColorToken = keyof typeof raw.color;
export type ColorScheme = 'light' | 'dark';
export type TextVariant = keyof typeof raw.typography;
export type FontWeightName = keyof typeof raw.fontFamily;

function resolveColors(modeIndex: 0 | 1): Record<ColorToken, string> {
  const entries = Object.entries(raw.color).map(([token, refs]) => [
    token,
    raw.primitives[refs[modeIndex] as Primitive],
  ]);
  return Object.fromEntries(entries) as Record<ColorToken, string>;
}

/** Semantic colours as hex, per scheme. Use for props that need a raw colour (icons, maps, StatusBar). */
export const colors: Record<ColorScheme, Record<ColorToken, string>> = {
  light: resolveColors(0),
  dark: resolveColors(1),
};

export const space = raw.space;
export const radius = raw.radius;
export const size = raw.size;
export const fontFamily = raw.fontFamily;

/** Box shadows (React Native `boxShadow` style). Use only for things that float: map buttons, sheets. */
export const elevation = raw.elevation;

type TypographyToken = {
  fontSize: number;
  lineHeight: number;
  trackingPercent: number;
  weight: string;
  tabular?: boolean;
  uppercase?: boolean;
};

function toTextStyle(t: TypographyToken): TextStyle {
  return {
    fontFamily: fontFamily[t.weight as FontWeightName],
    fontSize: t.fontSize,
    lineHeight: t.lineHeight,
    // Figma letter spacing is a percentage of font size; React Native uses points.
    letterSpacing: (t.trackingPercent * t.fontSize) / 100,
    ...(t.uppercase ? { textTransform: 'uppercase' } : null),
    ...(t.tabular ? { fontVariant: ['tabular-nums'] } : null),
  };
}

/** Text styles matching the Figma text styles (e.g. `title-lg` = Title/Large). */
export const typography = Object.fromEntries(
  Object.entries(raw.typography).map(([name, t]) => [name, toTextStyle(t as TypographyToken)]),
) as Record<TextVariant, TextStyle>;

/** "#2346F5" → "35 70 245" (the format Tailwind needs for opacity modifiers like bg-accent/50). */
export function hexToRgbChannels(hex: string): string {
  const n = parseInt(hex.replace('#', ''), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

/** CSS variable values per scheme, e.g. { '--bg-surface': '255 255 255', ... }. */
export function cssVariables(scheme: ColorScheme): Record<string, string> {
  return Object.fromEntries(
    Object.entries(colors[scheme]).map(([token, hex]) => [
      `--${token.replace(/\//g, '-')}`,
      hexToRgbChannels(hex),
    ]),
  );
}
