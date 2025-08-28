class resultPage {

  elements = {
    playlist: () => cy.get('[title="API Testing by Testers Talk☑️"]'),
  }

  goToPlaylist() {
    this.elements.playlist().click();
  }

}

// return current page class object
module.exports = new resultPage();