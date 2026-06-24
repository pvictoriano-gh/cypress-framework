export class Products {
  assertLoginSuccess() {
    cy.get(".title").should("have.text", "Products")
  }
}
