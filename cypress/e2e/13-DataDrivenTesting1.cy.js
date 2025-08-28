describe('Data Driven Test Suite1', () => {

  // assign jsonData to testData variable 
  let testData;

  // call from json file (datadriventesting1)
  before('Run Before All Test', () => {

    // get from fixture folder, then save variable json file 
    cy.fixture('datadriventesting1.json').then((jsonData) => {
      testData = jsonData;
    })
  })

  it('Data Driven Test1', () => {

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