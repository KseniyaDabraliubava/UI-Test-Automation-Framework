import { BasePage } from './BasePage'

export class LoginPage extends BasePage {

  private emailField = '[data-test="email"]'
  private passwordField = '[data-test="password"]'
  private loginButton = '[data-test="login-submit"]'

  private errorMessage = '[data-test="login-error"]'
  private alertDanger = '.alert-danger'

  private registerLink = '[data-test="register-link"]'

  private pageTitle = 'h3'

  private loginForm = '#login-form'

  private emailLabel = 'label[for="email"]'
  private passwordLabel = 'label[for="password"]'

  openLoginPage() {
    this.visit('/auth/login')
    this.waitForPageLoad()
  }

  getEmailField() {
    return cy.get(this.emailField)
  }

  getPasswordField() {
    return cy.get(this.passwordField)
  }

  getLoginButton() {
    return cy.get(this.loginButton)
  }

  typeEmail(email: string) {
    cy.get(this.emailField).clear().type(email)
  }

  typePassword(password: string) {
    cy.get(this.passwordField).clear().type(password)
  }

  clickLoginButton() {
    cy.get(this.loginButton).click()
  }

  loginWith(email: string, password: string) {
    this.typeEmail(email)
    this.typePassword(password)
    this.clickLoginButton()
  }

  getErrorMessage() {
    return cy.get(this.errorMessage)
  }

  getAlertDanger() {
    return cy.get(this.alertDanger)
  }

  getRegisterLink() {
    return cy.get(this.registerLink)
  }

  getPageTitle() {
    return cy.get(this.pageTitle)
  }

  clearEmailField() {
    cy.get(this.emailField).clear()
  }

  clearPasswordField() {
    cy.get(this.passwordField).clear()
  }
}
