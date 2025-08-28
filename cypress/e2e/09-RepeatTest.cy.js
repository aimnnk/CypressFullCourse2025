describe('Repeat Test Suite', () => {

  // method to repeat test
  Cypress._.times(3,(k) => {
    it('Repeat Test1', () => {
       cy.visit('https://www.saucedemo.com/')

      cy.get('#user-name').type("javascript by testers talk")

      // ✅ Correct way: check input value
      cy.get('#user-name').should("have.value", "javascript by testers talk")

      // ✅ or using expect inside .then
      cy.get('#user-name').then((element) => {
        expect(element).to.have.value("javascript by testers talk")
      })

      // ✅ check it contains part of the string
      cy.get('#user-name').invoke('val').should('contain', "javascript")

      // ✅ check element visibility
      cy.get('#user-name').should("be.visible")

      // ✅ compare number of characters
      cy.get('#user-name').invoke('val').then((value) => {
        expect(value.length).to.equal(26)
      })
    })
  })
  
})