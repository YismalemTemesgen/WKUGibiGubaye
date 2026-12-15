import React, { createContext, useContext, useMemo, useState } from 'react';

let currentDark = false; // read lazily by themedCreate()

const ThemeContext = createContext({ isDarkMode: false, setIsDarkMode: () => {}, colors: {} });

export const lightColors = {
  bg: '#FAF9F6', card: '#FFFFFF', text: '#111111', subText: '#666666',
  green: '#004D40', iconBg: '#E0F2F1', border: '#EEEEEE',
};
export const darkColors = {
  bg: '#121212', card: '#1E1E1E', text: '#EEEEEE', subText: '#AAAAAA',
  green: '#80CBC4', iconBg: '#2A3A38', border: '#333333',
};

export function ThemeProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  currentDark = isDarkMode; // set before children render
  const value = useMemo(
    () => ({ isDarkMode, setIsDarkMode, colors: isDarkMode ? darkColors : lightColors }),
    [isDarkMode]
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);

// ---------- Auto light -> dark color conversion ----------
function parseHex(c) {
  if (c === 'white') c = '#ffffff';
  if (c === 'black') c = '#000000';
  if (typeof c !== 'string' || c[0] !== '#') return null;
  let h = c.slice(1);
  if (h.length === 3) h = h.split('').map((x) => x + x).join('');
  if (h.length !== 6) return null;
  const n = parseInt(h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
const lum = ({ r, g, b }) => (0.299 * r + 0.587 * g + 0.114 * b) / 255;
const isNeutral = ({ r, g, b }) => Math.max(r, g, b) - Math.min(r, g, b) < 24;
const toHex = ({ r, g, b }) =>
  '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const lighten = ({ r, g, b }, t) => ({ r: r + (255 - r) * t, g: g + (255 - g) * t, b: b + (255 - b) * t });

function darkBackground(c) {
  const rgb = parseHex(c); if (!rgb) return c;
  const l = lum(rgb);
  if (l > 0.93 && isNeutral(rgb)) return l > 0.985 ? '#1E1E1E' : '#121212';
  if (l > 0.85) return '#24403B';   // light tinted boxes
  return c;
}
function darkText(c) {
  const rgb = parseHex(c); if (!rgb) return c;
  const l = lum(rgb);
  if (l < 0.3 && isNeutral(rgb)) return '#EEEEEE';
  if (l < 0.6 && isNeutral(rgb)) return '#AAAAAA';
  if (l < 0.45) return toHex(lighten(rgb, 0.55)); // dark green, red, etc.
  return c;
}
function darkBorder(c) {
  const rgb = parseHex(c); if (!rgb) return c;
  const l = lum(rgb);
  if (l > 0.8) return '#333333';
  if (l < 0.3) return toHex(lighten(rgb, 0.45)); // dark green etc. stays visible on dark
  return c;
}

const BG_KEYS = ['backgroundColor'];
const TEXT_KEYS = ['color', 'textDecorationColor'];
const BORDER_KEYS = ['borderColor', 'borderTopColor', 'borderBottomColor', 'borderLeftColor', 'borderRightColor'];

export function convertStyles(raw) {
  const out = {};
  Object.keys(raw).forEach((name) => {
    const s = { ...raw[name] };
    const looksLikeText = ['fontSize', 'fontWeight', 'lineHeight', 'fontStyle', 'letterSpacing'].some((k) => k in s);
    if (looksLikeText && !('color' in s)) s.color = '#EEEEEE';
    Object.keys(s).forEach((k) => {
      if (BG_KEYS.includes(k)) s[k] = darkBackground(s[k]);
      else if (TEXT_KEYS.includes(k)) s[k] = darkText(s[k]);
      else if (BORDER_KEYS.includes(k)) s[k] = darkBorder(s[k]);
    });
    out[name] = s;
  });
  return out;
}

// Use inside a screen: returns light styles normally, dark styles in dark mode
export function useThemedStyles(raw) {
  const { isDarkMode } = useTheme();
  return useMemo(() => (isDarkMode ? convertStyles(raw) : raw), [isDarkMode, raw]);
}

// Drop-in replacement for StyleSheet.create: styles switch with dark mode automatically
export function themedCreate(raw) {
  const cache = {};
  const out = {};
  Object.keys(raw).forEach((name) => {
    Object.defineProperty(out, name, {
      enumerable: true,
      get() {
        if (!currentDark) return raw[name];
        if (!cache[name]) cache[name] = convertStyles({ [name]: raw[name] })[name];
        return cache[name];
      },
    });
  });
  return out;
}

// For colors written directly in JSX, e.g. <Icon color={tc('#004D40')} />
export function tc(color) {
  return currentDark ? darkText(color) : color;
}

// A color palette object (like C in answersTheme.js) that switches with dark mode.
// Use:  export const C = themedColors({ ink: '#2B2725', ... }, { ink: '#EEEEEE', ... });
export function themedColors(light, dark) {
  const out = {};
  Object.keys(light).forEach((k) => {
    Object.defineProperty(out, k, {
      enumerable: true,
      get() { return currentDark && dark[k] !== undefined ? dark[k] : light[k]; },
    });
  });
  return out;
}