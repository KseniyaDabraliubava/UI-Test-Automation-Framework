declare namespace Cypress {
  interface Chainable {
    checkPageIsLoaded(): void
  }
}

Cypress.Commands.add('checkPageIsLoaded', () => {
  cy.get('body').should('be.visible')
  cy.document().its('readyState').should('eq', 'complete')
})
