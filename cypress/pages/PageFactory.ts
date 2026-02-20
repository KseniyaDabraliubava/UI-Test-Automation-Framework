import { HomePage } from './HomePage'
import { LoginPage } from './LoginPage'
import { ContactPage } from './ContactPage'

export class PageFactory {

  static getPage(pageName: string) {
    if (pageName === 'home') {
      return new HomePage()
    }
    if (pageName === 'login') {
      return new LoginPage()
    }
    if (pageName === 'contact') {
      return new ContactPage()
    }
    throw new Error('Неизвестная страница: ' + pageName)
  }

  static createHomePage() {
    return new HomePage()
  }

  static createLoginPage() {
    return new LoginPage()
  }

  static createContactPage() {
    return new ContactPage()
  }

}
