// import all js file
import HomePage from "./pages/HomePage"
import ResultPage from "./pages/ResultPage"
import PlaylistPage from "./pages/PlaylistPage"

describe('Page Object Test Suite', () => {

  it('Page Object Test1', () => {

    // navigate to youtube
    HomePage.visit()

    // search in youtube
    HomePage.searchInYoutube()

    // go to on playlist
    ResultPage.goToPlaylist()

    // validate playlist title
    PlaylistPage.elements.playlistTitle().should('have.text', 'API Testing Postman Tutorial Full Course 2024')
  })
})