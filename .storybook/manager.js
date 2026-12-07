import { addons } from "@storybook/manager-api"
import { lavenderTheme } from "./theme"

addons.setConfig({
  theme: lavenderTheme,
  sidebar: {
    filters: {
      hideInternalDocs: (item) => item.id !== "how-ai-was-used--docs",
    },
  },
})
