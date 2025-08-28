describe('Retry Test Suite', () => {

  // add retries here -- if failed they will attemptt test 2 time, if pass only 1 attempt
  it('Cypress Assertion Test', {retries : 1}, () => {
    cy.visit('https://www.saucedemo.com/')

    cy.get('#user-name').type("standard_user")

    // selector by attribute
    cy.get('input[type="text"]').invoke('val').then((value) => {
      cy.log("Text from input (by attribute):" + value)
    })

    // selector by id
    cy.get('#user-name').invoke('val').then((value) => {
      cy.log("Text from input (by id): "+ value)
    })

    cy.get('#password').type("secret_sauce")

    // contain - Login
    cy.contains('Login').click()
  })
})