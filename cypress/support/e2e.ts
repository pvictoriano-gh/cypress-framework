// ***********************************************************
// This example support/e2e.ts is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import "./commands"

Cypress.on("uncaught:exception", (err) => {
  const knownErrorMessages = [
    "https://events.backtrace.io/api/unique-events/submit?universe=UNIVERSE&token=TOKEN",
    "https://events.backtrace.io/api/summed-events/submit?universe=UNIVERSE&token=TOKEN",
  ]
  if (knownErrorMessages.includes(err.message)) {
    return false
  }
})
