const { defineConfig } = require("cypress");

/// <reference types="Cypress" />

module.exports = defineConfig({

  reporter: 'cypress-mochawesome-reporter',

  retries: {
    runMode: 1,
    },
    

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here    
      require('cypress-mochawesome-reporter/plugin')(on); 
    },
    
      testIsolation: false,
      baseUrl:"https://magento.softwaretestingboard.com",
  },
});
