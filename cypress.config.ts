import { defineConfig } from "cypress"

export default defineConfig({
  e2e: {
    viewportWidth: 1920,
    viewportHeight: 1200,
    pageLoadTimeout: 60000,
    requestTimeout: 15000,
    responseTimeout: 15000,
    defaultCommandTimeout: 10000,
    chromeWebSecurity: false,
    allowCypressEnv: false,
    watchForFileChanges: false,
    video: false,
    screenshotOnRunFailure: true,
    screenshotsFolder: "cypress/screenshots",
    experimentalModifyObstructiveThirdPartyCode: false,
    setupNodeEvents(on: any, config: any) {
      return config
    },
  },
  env: {
    grepFilterSpecs: true,
    grepOmitFiltered: true,
    visualRegressionType: "regression",
    visualRegressionBaseDirectory: "cypress/visual-regression",
    visualRegressionDiffDirectory: "cypress/visual-regression-diff",
    visualRegressionGenerateDiff: true,
    visualRegressionFailSilently: false,
  },
  expose: {
    VERSION: "1.0.0",
  },
})
