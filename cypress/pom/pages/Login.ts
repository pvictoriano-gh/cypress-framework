import { AcceptedCredentials } from "../components/AcceptedCredentials"

export class Login {
  // Component objects
  acceptedCredentials: AcceptedCredentials = new AcceptedCredentials()
  AcceptedCredentials() {
    return this.acceptedCredentials
  }

  // Page methods
  loginWithEnv(username: string, password: string) {
    cy.get('[data-test="username"]').fill(username)
    cy.get('[data-test="password"]').fill(password)
    cy.get('[data-test="login-button"]').click()
  }

  login(username: string, password: string) {
    // Resolve only non-empty values as env keys; cy.env() rejects empty strings.
    // Anything not defined in the env (e.g. literal invalid credentials) falls back to itself.
    const keysToResolve = [username, password].filter((value) => value !== "")

    if (keysToResolve.length === 0) {
      this.loginWithEnv(username, password)
    } else {
      cy.env(keysToResolve).then((env) => {
        this.loginWithEnv(env[username] ?? username, env[password] ?? password)
      })
    }
  }

  assertInvalidLogin(message: string) {
    cy.get('[data-test="error"]').should("contain", message)
  }
}
