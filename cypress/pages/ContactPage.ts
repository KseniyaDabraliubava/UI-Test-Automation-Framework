import { BasePage } from './BasePage'

export class ContactPage extends BasePage {

  private firstNameField = '[data-test="first-name"]'
  private lastNameField = '[data-test="last-name"]'
  private emailField = '[data-test="email"]'
  private messageField = '[data-test="message"]'
  private subjectDropdown = '[data-test="subject"]'
  private submitButton = '[data-test="contact-submit"]'
  private pageHeading = 'h3'

  openContactPage() {
    this.visit('/contact')
    this.waitForPageLoad()
  }

  getPageHeading() {
    return cy.get(this.pageHeading)
  }

  getFirstNameField() {
    return cy.get(this.firstNameField)
  }

  getLastNameField() {
    return cy.get(this.lastNameField)
  }

  getEmailField() {
    return cy.get(this.emailField)
  }

  getSubjectDropdown() {
    return cy.get(this.subjectDropdown)
  }

  getSubmitButton() {
    return cy.get(this.submitButton)
  }

  clickSubmit() {
    cy.get(this.submitButton).click()
  }

  fillContactForm(firstName: string, lastName: string, email: string, subject: string, message: string) {
    cy.get(this.firstNameField).clear().type(firstName)
    cy.get(this.lastNameField).clear().type(lastName)
    cy.get(this.emailField).clear().type(email)
    cy.get(this.subjectDropdown).select(subject)
    cy.get(this.messageField).clear().type(message)
  }

}
