describe('Dropdown List Suite', () => {

  it('Dropdown List Test', () => {
    cy.visit('https://example.cypress.io/commands/actions')

    // select by index
    // cy.get('.action-select').select(1);

    // select by visible text
    cy.get('.action-select').select('bananas');

    // select by value
    cy.get('.action-select').select('fr-oranges');
  })
})