/**
 * Tailwind (NativeWind) config generated from src/theme/tokens.json.
 *
 * Colour classes resolve to CSS variables set by <ThemeProvider> (light mode only).
 *
 *   Figma token            Tailwind class examples
 *   bg/surface             bg-surface
 *   text/secondary         text-fg-secondary
 *   border/default         border-line
 *   accent/default         bg-accent, active:bg-accent-pressed
 *   tag/cheapest/bg + fg   bg-cheapest text-cheapest-fg
 *   space/lg (16)          p-lg, gap-lg, mt-lg
 *   radius/md (14)         rounded-md
 */
const tokens = require('./src/theme/tokens.json');

const cssVar = (token) => `rgb(var(--${token.replace(/\//g, '-')}) / <alpha-value>)`;

const colors = {
  canvas: cssVar('bg/canvas'),
  surface: { DEFAULT: cssVar('bg/surface'), raised: cssVar('bg/surface-raised') },
  subtle: cssVar('bg/subtle'),
  pressed: cssVar('bg/pressed'),
  inverse: cssVar('bg/inverse'),
  fg: {
    DEFAULT: cssVar('text/primary'),
    secondary: cssVar('text/secondary'),
    tertiary: cssVar('text/tertiary'),
    disabled: cssVar('text/disabled'),
    inverse: cssVar('text/inverse'),
    'on-accent': cssVar('text/on-accent'),
    accent: cssVar('text/accent'),
  },
  icon: { DEFAULT: cssVar('icon/primary'), secondary: cssVar('icon/secondary') },
  line: { DEFAULT: cssVar('border/default'), strong: cssVar('border/strong'), focus: cssVar('border/focus') },
  accent: {
    DEFAULT: cssVar('accent/default'),
    pressed: cssVar('accent/pressed'),
    subtle: cssVar('accent/subtle'),
    disabled: cssVar('accent/disabled'),
  },
  cheapest: { DEFAULT: cssVar('tag/cheapest/bg'), fg: cssVar('tag/cheapest/fg') },
  fastest: { DEFAULT: cssVar('tag/fastest/bg'), fg: cssVar('tag/fastest/fg') },
  error: { DEFAULT: cssVar('status/error'), subtle: cssVar('status/error-subtle') },
  warning: { DEFAULT: cssVar('status/warning'), subtle: cssVar('status/warning-subtle') },
  success: { DEFAULT: cssVar('status/success'), subtle: cssVar('status/success-subtle') },
  route: cssVar('map/route'),
};

const px = (obj) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, `${v}px`]));

const fontSize = Object.fromEntries(
  Object.entries(tokens.typography).map(([name, t]) => [
    name,
    [
      `${t.fontSize}px`,
      { lineHeight: `${t.lineHeight}px`, letterSpacing: `${(t.trackingPercent * t.fontSize) / 100}px` },
    ],
  ]),
);

/** @type {import('tailwindcss').Config} */
module.exports = {
  // 'media' (the default) crashes NativeWind on web. The app is light-only, so dark: classes are never used.
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors,
      spacing: px(tokens.space),
      borderRadius: px(tokens.radius),
      fontSize,
      fontFamily: {
        sans: [tokens.fontFamily.regular],
        'sans-medium': [tokens.fontFamily.medium],
        'sans-semibold': [tokens.fontFamily.semibold],
        'sans-bold': [tokens.fontFamily.bold],
        'sans-extrabold': [tokens.fontFamily.extrabold],
      },
    },
  },
  plugins: [],
};
