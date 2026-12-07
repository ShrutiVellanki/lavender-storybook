import { addons } from "@storybook/manager-api"
import { highlighterTheme } from "./theme"

addons.setConfig({
  theme: highlighterTheme,
  sidebar: {
    filters: {
      hideInternalDocs: (item) => item.id !== "how-ai-was-used--docs",
    },
  },
})
