import {buildLegacyTheme} from 'sanity'

// Colors from the website tokens (web/app/globals.css).
// The Studio is dark: olive background with white text, like the website header and footer.
// A legacy theme locks the color scheme (no Appearance menu); Sanity picks the dark scheme
// because --component-bg is dark, and that scheme uses --main-navigation-color.
const olive = '#313325'
const gold = '#c79c6e'
// Sanity derives button text from the olive background, so the website gold (3.4:1) is too dark
// for buttons and selected items; this lighter champagne gold reaches 4.5:1.
const goldLight = '#e0c29e'
// Lighter than the website's muted gray so input borders stay visible on olive.
const gray = '#9a9a96'

export const theme = buildLegacyTheme({
  '--font-family-base': '"Helvetica Neue", Helvetica, Arial, sans-serif',
  '--black': '#1d1d1b',
  '--white': '#ffffff',
  '--gray': gray,
  '--gray-base': gray,
  '--component-bg': olive,
  '--component-text-color': '#ffffff',
  '--brand-primary': goldLight,
  '--default-button-primary-color': goldLight,
  '--focus-color': gold,
  '--main-navigation-color': olive,
  '--main-navigation-color--inverted': '#ffffff',
})
