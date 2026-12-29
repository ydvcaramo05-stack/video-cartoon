export const THEME = {
  ink: '#151822',
  inkSoft: '#2A3042',
  strokeWidth: 5.5,
  strokeThick: 7,
  strokeThin: 3.5,

  // Paleta 2D cartoon limpia + acentos navideños cálidos
  cream: '#FFF7E8',
  warmWall: '#F6E8CF',
  wallShade: '#E8D3B0',
  woodLight: '#C98A52',
  woodMid: '#A46635',
  woodDark: '#6E401F',

  skyTop: '#6CC4EE',
  skyBottom: '#CBEFFD',
  nightTop: '#1E2A4A',
  nightBottom: '#324675',

  pineGreen: '#1E6B52',
  pineDark: '#124636',
  teal: '#2A9D8F',
  tealLight: '#5DC7BA',

  red: '#E63946',
  redDark: '#B32430',
  gold: '#FFB703',
  goldLight: '#FFD866',
  orange: '#F48C06',
  blue: '#277DA1',
  blueLight: '#73C2FB',

  white: '#FFFFFF',
  paper: '#FFFDF8',
  shadow: 'rgba(21, 24, 34, 0.18)',
  shadowStrong: 'rgba(21, 24, 34, 0.28)',
} as const;

export const FONT_FAMILY = "'Nunito', 'Fredoka', 'Segoe UI', system-ui, sans-serif";

export const CARTOON_BORDER = `${THEME.strokeWidth}px solid ${THEME.ink}`;
export const CARTOON_SHADOW = `0 10px 0 ${THEME.ink}`;
export const CARTOON_SHADOW_SM = `0 6px 0 ${THEME.ink}`;
