const jsonData = require('../fixtures/datadriventesting2.json')

describe('Data Driven Test Suite2', () => {

  // to test for multiple data from datadriventesting2
  jsonData.forEach((testData) => {
    it('Data Driven Test2', () => {

    cy.visit('https://www.saucedemo.com/')

    cy.get('#user-name').type("api testing by testers talk")

    cy.get('#user-name').clear()

    // 
    cy.get('#user-name').type(testData.skill1)


    cy.get('#password').type(testData.skill2)

    // contain - Login
    cy.contains('Login').click()
  })
  })
})

  