class playlistPage {

  elements = {
    playlistTitle: () => cy.get('#above-the-fold > :nth-child(1) > h1.style-scope > .style-scope'),
  }

}

// return current page class object
module.exports = new playlistPage();