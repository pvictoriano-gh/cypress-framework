/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }

import "cypress-fill-command"

Cypress.Commands.add("clickUntilVisible", (clickSelector: string, targetSelector: string, maxAttempts: number = 4) => {
  if (maxAttempts <= 0) {
    throw new Error(`Element with selector "${targetSelector}" not visible after maximum attempts.`)
  }
  cy.get("body").then(($body) => {
    const $target = $body.find(targetSelector)
    const isVisible = $target.length > 0 && $target.is(":visible")

    if (!isVisible) {
      cy.get(clickSelector).click()
      cy.wait(500)
      cy.clickUntilVisible(clickSelector, targetSelector, maxAttempts - 1)
    } else {
      cy.log(`Element "${targetSelector}" is now visible.`)
    }
  })
})

Cypress.Commands.add("getIframe", (iframeName: string) => {
  return cy
    .get(`iframe[name="${iframeName}"]`, { timeout: 60000 })
    .its("0.contentDocument.body")
    .should("not.be.empty")
    .then(cy.wrap)
})

Cypress.Commands.add("clickElementById", (elementId: string) => {
  return cy.get(`#${elementId}`).click()
})

declare global {
  namespace Cypress {
    interface Chainable {
      clickUntilVisible(clickSelector: string, targetSelector: string, maxAttempts?: number): Chainable<void>
      getIframe(iframeName: string): Chainable<any>
      clickElementById(elementId: string): Chainable<JQuery<HTMLElement>>
    }
  }
}
