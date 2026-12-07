import "../src/styles/globals.css"
import { withThemeByClassName } from "@storybook/addon-themes"
import { highlighterTheme } from "./theme"

/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    docs: {
      theme: highlighterTheme,
    },
    options: {
      storySort: {
        order: [
          "Welcome",
          "Design Tokens",
          ["Colour and Theming", "Typography", "Size", "Space", "Shape", "Defining Component Inputs"],
          "Inputs",
          "Layout",
          "Data Display",
          "Information",
          "Forms",
          "Theme",
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    a11y: {
      config: {
        rules: [
          { id: "color-contrast", enabled: true },
          { id: "label", enabled: true },
          { id: "button-name", enabled: true },
          { id: "aria-roles", enabled: true },
          { id: "aria-valid-attr-value", enabled: true },
        ],
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: {
        "Light": "",
        "Dark": "dark",
      },
      defaultTheme: "Light",
    }),
  ],
}

export default preview
