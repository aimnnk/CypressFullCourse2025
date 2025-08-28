class homePage {

  elements = {
    searchTextbox: () => cy.get('input[placeholder="Search"]'),
    searchIone: () => cy.get('button[title="Search"]')
  }

  visit() {
    cy.visit('https://www.youtube.com/')
  }

  searchInYoutube(){
    this.elements.searchTextbox().type('api testing by testers talks'),
    this.elements.searchIone().click()
  }
}

// return current page class object
module.exports = new homePage();