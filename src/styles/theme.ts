export const theme = {
  colors: {
    background: '#121619',          // Deep charcoal
    panelBackground: 'rgba(23, 30, 36, 0.65)', // Glassmorphic translucency
    surface: '#1A2126',             // Solid dark
    primary: '#00E5FF',             // Electric Teal / Cyan (from UI mock)
    text: '#E2E8F0',                // Off-white for general text
    textDim: '#8A9AAB',             // Dimmed text for explorers/metadata
    codeText: '#EDEDED',            // "Outfit/Inter monospace text"
    border: 'rgba(255, 255, 255, 0.08)',
    keyword: '#FF79C6',
    function: '#50FA7B',
    string: '#F1FA8C',
    comment: '#6272A4',
  },
  typography: {
    ui: 'System', // Will map to Outfit if loaded
    code: 'monospace', // Inter Monospace
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 6,
    md: 12,
    lg: 18,
    xl: 24,
  }
};
