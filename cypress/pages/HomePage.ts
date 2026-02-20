import { BasePage } from './BasePage'

export class HomePage extends BasePage {

  private logo = '.navbar-brand'
  private searchInput = '[data-test="search-query"]'
  private searchBtn = '[data-test="search-submit"]'
  private productCards = '.card'
  private productNames = '[data-test="product-name"]'
  private productPrices = '[data-test="product-price"]'

  openHomePage() {
    this.visit('/')
    this.waitForPageLoad()
  }

  getLogo() {
    return cy.get(this.logo)
  }

  getSearchInput() {
    return cy.get(this.searchInput)
  }

  searchForProduct(query: string) {
    cy.get(this.searchInput).clear().type(query)
    cy.get(this.searchBtn).click()
  }

  getProductCards() {
    return cy.get(this.productCards)
  }

  getProductNames() {
    return cy.get(this.productNames)
  }

  getProductPrices() {
    return cy.get(this.productPrices)
  }

}
