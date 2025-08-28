describe('Module1', () => {

  // will run before start all test
  before('Running Before All Test', () =>{
    cy.log('Running before all test')
  })

  // will run after each test complete
  afterEach('Running After Each Test', () =>{
    cy.log('Running after each test')
  })


  it('Module1 Test1', () => {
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