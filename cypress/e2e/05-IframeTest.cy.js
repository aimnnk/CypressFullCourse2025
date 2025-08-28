//import cypress iframe
import 'cypress-iframe'

describe('Iframe Suite', () => {

  it('Iframe Test', () => {
    cy.visit('./iframesdemo.html')

    // get frame name
    // cy.frameLoaded('[name="myframe"]')

    // get frame id
    cy.frameLoaded('#buttonframe')


    // perform action
    cy.iframe('[name="myframe"]').contains('Donwloads').click()

  })
})