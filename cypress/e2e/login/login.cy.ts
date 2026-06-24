import { App } from "../../pom/App"
import testData from "../../fixtures/login.json"

describe("Login Tests", () => {
  beforeEach(() => {
    App.visit(Cypress.expose("URL_LOGIN"))
    App.Login().AcceptedCredentials().assertAcceptedCredentialsShouldShow()
  })

  // Data-driven tests for invalid login scenarios
  testData.invalidLoginTestCases.forEach(
    (invalidLoginTestCases: { scenario: string; username: string; password: string; message: string }, index: number) => {
      it(`should not login: ${invalidLoginTestCases.scenario}`, () => {
        App.Login().login(invalidLoginTestCases.username, invalidLoginTestCases.password)
        App.Login().assertInvalidLogin(invalidLoginTestCases.message)
      })
    },
  )

  // Positive test case for valid login
  it("should login: valid credentials", () => {
    App.Login().login("USERNAME_CORRECT", "PASSWORD_CORRECT")
    App.Products().assertLoginSuccess()
  })
})
