// user_story_Id: NOTE-001
// squash_path: Ecole App/Notes/Saisie

describe("Module Notes", () => {
  beforeEach(() => {
    cy.login("prof@ecole-test.com", "motdepasse123");
  });

  it("NOTE-001-01 : saisit une note valide pour un élève", () => {
    // Action : le professeur saisit une note comprise entre 0 et 20
    cy.visit("/notes/saisie");
    cy.get('select[name="eleve"]').select("Jean Dupont");
    cy.get('input[name="note"]').type("15");
    cy.get('button[type="submit"]').click();

    // Résultat attendu : la note est enregistrée et visible dans le tableau
    cy.contains("Note enregistrée").should("be.visible");
    cy.contains("15").should("be.visible");
  });

  it("NOTE-001-02 : rejette une note hors intervalle (0-20)", () => {
    // Action : le professeur saisit une note supérieure à 20
    cy.visit("/notes/saisie");
    cy.get('select[name="eleve"]').select("Jean Dupont");
    cy.get('input[name="note"]').type("25");
    cy.get('button[type="submit"]').click();

    // Résultat attendu : un message d'erreur bloque la saisie
    cy.contains("La note doit être comprise entre 0 et 20").should("be.visible");
  });
});
