import { HomePage } from '../pages/HomePage'

describe('Main page', () => {

  const homePage = new HomePage()

  beforeEach(() => {
    homePage.openHomePage()
  })

  context('Basic display', () => {

    it('Page loads normally', () => {
      cy.url().should('include', 'practicesoftwaretesting.com')
      cy.get('body').should('be.visible')
    })

    it('Logo is visible at the top', () => {
      homePage.getLogo().should('be.visible')
    })

    it('Navigation menu is displayed', () => {
      cy.get('nav').should('exist')
      cy.get('.nav-link').should('have.length.greaterThan', 0)
    })

    it('Sign In button is in header', () => {
      cy.contains('Sign in').should('be.visible')
    })

  })

  context('Product list', () => {

    it('Products are on main page', () => {
      homePage.getProductCards().should('have.length.greaterThan', 0)
    })

    it('Each product has a name', () => {
      homePage.getProductNames().each(($el) => {
        cy.wrap($el).should('not.be.empty')
      })
    })

    it('Price is displayed for products', () => {
      cy.get('[data-test="product-price"]').first().should('contain', '$')
    })

  })

  context('Search', () => {

    it('Search field on the page', () => {
      cy.get('[data-test="search-query"]').should('be.visible')
    })

    it('Search finds products', () => {
      homePage.searchForProduct('pliers')

      cy.get('[data-test="product-name"]', { timeout: 10000 }).should('have.length.greaterThan', 0)

      cy.get('[data-test="product-name"]').first().invoke('text').then((text) => {
        expect(text.toLowerCase()).to.include('pliers')
      })
    })

    it('Category filter is working', () => {
      cy.get('input[type="checkbox"]', { timeout: 8000 }).first().check({ force: true })

      cy.get('[data-test="product-name"]', { timeout: 10000 }).should('have.length.greaterThan', 0)
    })

  })

})
