describe('Record and Play Suite', () => {
  it('Test1', () => {
    cy.visit('https://www.youtube.com/')
    /* ==== Generated with Cypress Studio ==== */
    cy.get('.ytSearchboxComponentInput').clear('te');
    cy.get('.ytSearchboxComponentInput').type('tester talk');
    cy.get('.ytSearchboxComponentSearchButton').click();
    cy.get('#channel-title > #container > #text-container > #text').click();
    /* ==== End Cypress Studio ==== */
  })

  /* ==== Test Created with Cypress Studio ==== */
  it('JavaScriptByTestersTalk', function() {
    /* ==== Generated with Cypress Studio ==== */
    cy.visit('https://www.youtube.com/');
    cy.get('.ytSearchboxComponentInput').clear('ja');
    cy.get('.ytSearchboxComponentInput').type('javascript by testers talk');
    cy.get('.ytSearchboxComponentSearchButton > .ytIconWrapperHost > .yt-icon-shape > div').click();
    /* ==== End Cypress Studio ==== */
  });
})