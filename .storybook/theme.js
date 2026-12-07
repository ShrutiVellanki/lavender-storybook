import { create } from "@storybook/theming/create"

// Storybook chrome styled after shrutivellanki.com: ink on paper,
// one pale-yellow accent, Atkinson Hyperlegible Next throughout.
const fontBase = '"Atkinson Hyperlegible Next", ui-sans-serif, system-ui, -apple-system, sans-serif'
const fontCode = 'ui-monospace, SFMono-Regular, Menlo, monospace'

export const highlighterTheme = create({
  base: "light",
  brandTitle: "Highlighter UI — Shruti Vellanki",
  brandUrl: "https://www.shrutivellanki.com/",
  brandTarget: "_blank",

  fontBase,
  fontCode,

  colorPrimary: "#0a0a0a",
  colorSecondary: "#0a0a0a",

  appBg: "#f3f3f1",
  appContentBg: "#ffffff",
  appPreviewBg: "#ffffff",
  appBorderColor: "#0a0a0a",
  appBorderRadius: 12,

  textColor: "#0a0a0a",
  textInverseColor: "#fafafa",
  textMutedColor: "#4d4d4d",

  barBg: "#ffffff",
  barTextColor: "#4d4d4d",
  barSelectedColor: "#0a0a0a",
  barHoverColor: "#0a0a0a",

  buttonBg: "#fff0a3",
  buttonBorder: "#0a0a0a",
  booleanBg: "#f3f3f1",
  booleanSelectedBg: "#fff0a3",

  inputBg: "#ffffff",
  inputBorder: "#0a0a0a",
  inputTextColor: "#0a0a0a",
  inputBorderRadius: 12,
})
