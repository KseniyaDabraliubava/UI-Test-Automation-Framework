// import { defineConfig } from 'cypress'
// import allureWriter from '@shelex/cypress-allure-plugin/writer'

// export default defineConfig({
//   e2e: {
//     // базовый URL сайта для тестов
//     baseUrl: 'https://practicesoftwaretesting.com',

//     // папка с тестами
//     specPattern: 'cypress/e2e/**/*.cy.ts',

//     // поддержка файл
//     supportFile: 'cypress/support/e2e.ts',

//     // скриншоты при падении теста
//     screenshotOnRunFailure: true,
//     screenshotsFolder: 'cypress/screenshots',

//     // видео запись
//     video: false,

//     // таймауты
//     defaultCommandTimeout: 10000,
//     pageLoadTimeout: 30000,

//     // разрешение окна браузера
//     viewportWidth: 1280,
//     viewportHeight: 720,

//     setupNodeEvents(on, config) {
//       // подключаем allure writer для генерации отчётов
//       allureWriter(on, config)
//       return config
//     },

//     env: {
//       // настройки для allure репортера
//       allure: true,
//       allureReuseAfterSpec: true,

//       // тестовые данные пользователя
//       validEmail: 'customer@practicesoftwaretesting.com',
//       validPassword: 'welcome01',
//     }
//   }
// })
import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'https://practicesoftwaretesting.com',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 10000,
    video: false,
  }
})
