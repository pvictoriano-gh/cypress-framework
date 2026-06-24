import { Login, Products } from "./pages"

export class App {
  // Page objects
  static login: Login = new Login()
  static products: Products = new Products()

  static Login() {
    return this.login
  }

  static Products() {
    return this.products
  }

  // Utility methods
  static visit(url: string) {
    cy.visit(url)
  }

  static clearAllVariables() {
    cy.task("clearAllVars").then(() => {
      cy.log("All variables cleared in task.")
    })
  }
}
