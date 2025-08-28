describe('Cypress Selector Suite', () => {

  it('Cypress Selector Test'), () => {

    cy.visit('https://www.youtube.com/@testerstalk') 

    // cy.visit('https://www.google.com/search?q=javascript+by+testers+talk')

    // selector by attribute
    //cy.get('textarea[class="gLFyf"]').then((element) => {
    //  cy.log("Text from Google:" + element.text)
    //})
    
    // selector by id
    //cy.get('#APjFqb').then((element) => {
    //  cy.log("Text from Google:" + element.text)
    //})

    // first element
    // cy.get('div[role='listitem'][data-hveid='CBAQAA']').first().click()

    // last element
    // cy.get('div[role='listitem'][data-hveid='CBAQAA']').last().click()

    // index element
    // cy.get('div[role='listitem'][data-hveid='CBAQAA']').eq(1).click()

    // starts-with -- submit click on submit button
    // cy.get('button[type^="sub"]').click();

    // ends-with -- submit click on submit button
    // cy.get('button[type$="mit"]').click()

    // contains - CSS
    // cy.get('button[type*="ubmi"]').click()

    // contains - Cypress
    // cy.contains('JavaScript by Testers Talk').click();

    cy.get('yt-tab-shape > div').eq(1).click()

  }
})