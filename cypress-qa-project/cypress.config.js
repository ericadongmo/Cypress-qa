const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // Remplace par l'URL de l'application testée (ex: environnement de staging SEKOUH)
    baseUrl: "http://localhost:3000",
    setupNodeEvents(on, config) {
      // implémenter les événements node ici si besoin
    },
    specPattern: "cypress/e2e/**/*.cy.js",
  },
  viewportWidth: 1280,
  viewportHeight: 800,
});
