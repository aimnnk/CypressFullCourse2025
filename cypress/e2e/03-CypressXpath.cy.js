describe('Cypress Xpath Suite', () => {

  it('Cypress Xpath Test', () => {

    cy.visit('https://www.saucedemo.com/')

    cy.get('#user-name').type("standard_user")

    cy.xpath('//input[@id="user-name"]').clear()

    cy.xpath('//*[@id="user-name"]').type("performance_glitch_user")

    cy.xpath('//*[@id="password"]').type("secret_sauce")

    cy.xpath('//*[@id="login-button"]').click()
  })
})