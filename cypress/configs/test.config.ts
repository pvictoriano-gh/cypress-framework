import baseConfig from "../../cypress.config"
import { defineConfig } from "cypress"
import dotenvPlugin from "cypress-dotenv"
import path from "path"
import fs from "fs"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

let taskVariable: { [key: string]: any } = {}
const baseUrl = "https://www.saucedemo.com"

const e2eOverride = {
  baseUrl: baseUrl,
  setupNodeEvents(on: Cypress.PluginEvents, config: Cypress.PluginConfigOptions) {
    const envPath = path.resolve(__dirname, "../env/test.env")

    if (!fs.existsSync(envPath)) {
      throw new Error(`.env file not found at ${envPath}`)
    }

    const updatedConfig = dotenvPlugin(config, { path: envPath }, true)

    on("task", {
      saveVarNameToValue({ varName, varValue }: { varName: string; varValue: any }) {
        taskVariable[varName] = varValue
        return null
      },

      getVarValueByName(varName: string) {
        return taskVariable[varName] ?? null
      },

      clearValueByName(varName: string) {
        delete taskVariable[varName]
        return null
      },

      clearAllVars() {
        taskVariable = {}
        return null
      },
    })

    return updatedConfig
  },
}

// Non-sensitive
const exposeOverride = {
  ENVIRONMENT: "TEST",
  URL_LOGIN: baseUrl,
}

export default defineConfig({
  ...baseConfig,
  e2e: {
    ...baseConfig.e2e,
    ...e2eOverride,
  },
  env: {
    ...baseConfig.env,
  },
  expose: {
    ...baseConfig.expose,
    ...exposeOverride,
  },
})
