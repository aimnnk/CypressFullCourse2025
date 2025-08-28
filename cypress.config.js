const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here

      // generate html report plugin
      require('cypress-mochawesome-reporter/plugin')(on);
    },
    // for record test
    experimentalStudio: true,

    // stop auto run after changes in code
    watchForFileChanges: false,

    // generate html report
    reporter: 'cypress-mochawesome-reporter',

    // record video in cypress
    video: true,
  },
});
