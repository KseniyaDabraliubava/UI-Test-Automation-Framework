export class BasePage {

  visit(path: string) {
    cy.visit(path)
  }

  waitForPageLoad() {
    cy.get('body').should('be.visible')
  }

}
