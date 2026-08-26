// user_story_Id: MAT-001
// squash_path: Ecole App/Matieres/Creation

describe("Module Matières", () => {
  beforeEach(() => {
    cy.fixture("matieres").as("matieresData");
    cy.login("admin@ecole-test.com", "motdepasse123");
  });

  it("MAT-001-01 : affiche la liste des matières existantes", () => {
    // Action : l'utilisateur ouvre la page de gestion des matières
    cy.visit("/matieres");

    // Résultat attendu : la liste des matières s'affiche avec leur coefficient
    cy.get("[data-cy=matiere-row]").should("have.length.greaterThan", 0);
    cy.contains("Mathématiques").should("be.visible");
  });

  it("MAT-001-02 : ajoute une nouvelle matière avec succès", () => {
    // Action : l'utilisateur remplit le formulaire d'ajout d'une matière
    cy.visit("/matieres");
    cy.get("[data-cy=add-matiere-btn]").click();
    cy.get('input[name="nom"]').type("Histoire-Géographie");
    cy.get('input[name="coefficient"]').type("3");
    cy.get('button[type="submit"]').click();

    // Résultat attendu : la nouvelle matière apparaît dans la liste
    cy.contains("Histoire-Géographie").should("be.visible");
  });

  it("MAT-001-03 : rejette un coefficient invalide (cas limite)", () => {
    // Action : l'utilisateur saisit un coefficient négatif
    cy.visit("/matieres");
    cy.get("[data-cy=add-matiere-btn]").click();
    cy.get('input[name="nom"]').type("Sport");
    cy.get('input[name="coefficient"]').type("-1");
    cy.get('button[type="submit"]').click();

    // Résultat attendu : un message d'erreur de validation s'affiche
    cy.contains("Le coefficient doit être positif").should("be.visible");
  });
});
