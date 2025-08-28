// intellisense & intelligent code completion (auto completion) -- must put before start code -- another options can create jsconfig.json
// /// <reference types="Cypress"/>


describe('Test Suite 1', () => {

  it('My First Test 1', () => {

    cy.log('Test 1 is started')

    cy.visit('https://www.youtube.com/')

    cy.log('Navigate to YOutube site')

    cy.get("input[placeholder='Search']").type("rare tv")

    cy.get("button[title='Search'] div").click()

    cy.log('Test 1 is completed')
  })

  
  it('My First Test 2', () => {

    cy.log('Test 2 is started')

    cy.visit('https://www.youtube.com/')

    cy.log('Navigate to YOutube site')

    cy.get("input[placeholder='Search']").type("javascript by testers talks")

    cy.get("button[title='Search'] div").click()

    cy.log('Test 2 is completed')
    
  })
})