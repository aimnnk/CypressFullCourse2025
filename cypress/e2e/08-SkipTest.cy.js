describe('Skip test Suite', () => {

  it('Skip Test1', () => {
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

    // starts-with -- submit click on submit button
    // cy.get('input[type^="sub"]').click();

    // ends-with -- submit click on submit button
    // cy.get('input[type$="mit"]').click()

    // contains - CSS
    // cy.get('input[type*="ubmi"]').click()

    // contain - Login
    cy.contains('Login').click()
  })

  // call one method which is .skip -- disable this particular test from test suite execution
  it.skip('Skip Test2', () => {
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

    // starts-with -- submit click on submit button
    // cy.get('input[type^="sub"]').click();

    // ends-with -- submit click on submit button
    // cy.get('input[type$="mit"]').click()

    // contains - CSS
    // cy.get('input[type*="ubmi"]').click()

    // contain - Login
    cy.contains('Login').click()
  })

  it('Skip Test3', () => {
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

    // starts-with -- submit click on submit button
    // cy.get('input[type^="sub"]').click();

    // ends-with -- submit click on submit button
    // cy.get('input[type$="mit"]').click()

    // contains - CSS
    // cy.get('input[type*="ubmi"]').click()

    // contain - Login
    cy.contains('Login').click()
  })
})