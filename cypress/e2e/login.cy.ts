import { PageFactory } from '../pages/PageFactory'

describe('Login Page', () => {

  const loginPage = PageFactory.createLoginPage()

  beforeEach(() => {
    loginPage.openLoginPage()
  })

  context('Form elements', () => {

    it('Login page opens', () => {
      cy.url().should('include', '/auth/login')
      cy.checkPageIsLoaded()
    })

    it('Email field is present', () => {
      loginPage.getEmailField().should('be.visible')
      loginPage.getEmailField().should('not.be.disabled')
    })

    it('Password field is present', () => {
      loginPage.getPasswordField().should('be.visible')
      loginPage.getPasswordField().should('have.attr', 'type', 'password')
    })

    it('Login button', () => {
      loginPage.getLoginButton().should('be.visible')
      loginPage.getLoginButton().should('have.value', 'Login')
    })

    it('Registration link', () => {
      loginPage.getRegisterLink().should('be.visible')
    })

  })

  context('Successful login', () => {

    it('Login with correct data works', () => {
      loginPage.loginWith('customer@practicesoftwaretesting.com', 'welcome01')
      cy.url().should('not.include', '/auth/login')
    })

  })

  context('Errors due to incorrect data', () => {

    it('Incorrect password - shows error', () => {
      loginPage.loginWith('customer@practicesoftwaretesting.com', 'wrongpassword')

      cy.get('[data-test="login-error"], .alert-danger', { timeout: 5000 }).should('be.visible')
    })

    it('Non-existent email - shows an error', () => {
      loginPage.loginWith('non-existent@test.com', 'welcome01')

      cy.get('[data-test="login-error"], .alert-danger', { timeout: 5000 }).should('be.visible')
    })

    it('Empty form - remains on the login page', () => {
      loginPage.clickLoginButton()
      cy.url().should('include', '/auth/login')
    })

    it('Incorrect email format is not accepted', () => {
      loginPage.typeEmail('Hello')
      loginPage.typePassword('welcome01')
      loginPage.clickLoginButton()

      loginPage.getEmailField().then(($input) => {
        const el = $input[0] as HTMLInputElement
        expect(el.validity.valid).to.eq(false)
      })
    })

  })

})
