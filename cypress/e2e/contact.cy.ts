import { ContactPage } from '../pages/ContactPage'

describe('Contacts page', () => {

  const contactPage = new ContactPage()

  beforeEach(() => {
    contactPage.openContactPage()
  })

  context('Page elements', () => {

    it('Page is open', () => {
      cy.url().should('include', '/contact')
      cy.checkPageIsLoaded()
    })

    it('Page title', () => {
      contactPage.getPageHeading().should('be.visible')
    })

    it('Name field', () => {
      contactPage.getFirstNameField().should('be.visible')
    })

    it('Last Name field', () => {
      contactPage.getLastNameField().should('be.visible')
    })

    it('Email field', () => {
      cy.get('[data-test="email"]').should('be.visible')
      cy.get('[data-test="email"]').should('have.attr', 'type', 'email')
    })

  })


  context('Form elements', () => {

    it('Dropdown list', () => {
      contactPage.getSubjectDropdown().should('be.visible')

      cy.get('[data-test="subject"] option').should('have.length.greaterThan', 0)
    })

    it('Message text', () => {
      cy.get('textarea[data-test="message"]').should('be.visible')
    })

    it('Submit button', () => {
      contactPage.getSubmitButton().should('be.visible')
      contactPage.getSubmitButton().should('not.be.disabled')
    })

  })

  context('Form sending', () => {

    it('Empty form is not submitted and shows errors', () => {
      contactPage.clickSubmit()

      cy.get('.help-block, .alert-danger, [class*="invalid"], [class*="error"]', { timeout: 5000 })
        .should('exist')
    })

    it('Form is sent if everything is filled in correctly.', () => {
      cy.fixture('testData').then((data) => {
        contactPage.fillContactForm(
          data.contactForm.firstName,
          data.contactForm.lastName,
          data.contactForm.email,
          data.contactForm.subject,
          data.contactForm.message
        )

        contactPage.clickSubmit()

        cy.get('.alert-success', { timeout: 10000 }).should('be.visible')
        cy.get('.alert-success').should('contain.text', 'Thanks')
      })
    })

  })

})
