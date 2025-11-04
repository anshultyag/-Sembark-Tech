describe('Home Page', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should display the home page with products', () => {
    cy.get('h1').contains('Products').should('be.visible');
    cy.get('a[href*="/product/"]').should('have.length.greaterThan', 0);
  });

  it('should display category filters', () => {
    cy.contains('Filter by Category').should('be.visible');
    cy.get('button').contains('electronics', { matchCase: false }).should('exist');
  });

  it('should filter products by category', () => {
    cy.get('button').contains('electronics', { matchCase: false }).click();
    cy.url().should('include', 'categories');
    cy.get('a[href*="/product/"]').should('have.length.greaterThan', 0);
  });

  it('should filter products by multiple categories', () => {
    cy.get('button').contains('electronics', { matchCase: false }).click();
    cy.wait(500);
    cy.get('button').contains('jewelery', { matchCase: false }).click();
    cy.url().should('include', 'categories');
    cy.get('a[href*="/product/"]').should('have.length.greaterThan', 0);
  });

  it('should clear filters when clicking same category again', () => {
    cy.get('button').contains('electronics', { matchCase: false }).click();
    cy.wait(500);
    cy.url().should('include', 'categories');
    cy.get('button').contains('electronics', { matchCase: false }).click();
    cy.wait(500);
    cy.url().should('not.include', 'categories');
  });

  it('should navigate to product detail page when clicking on a product', () => {
    cy.get('a[href*="/product/"]').first().click();
    cy.url().should('match', /\/product\/\d+\/details/);
    cy.contains('Back to Home').should('be.visible');
  });

  it('should display product cards with images and prices', () => {
    cy.get('a[href*="/product/"]').first().within(() => {
      cy.get('img').should('be.visible');
      cy.contains('$').should('be.visible');
    });
  });

  it('should persist filters in URL on page refresh', () => {
    cy.get('button').contains('electronics', { matchCase: false }).click();
    cy.wait(500);
    cy.url().should('include', 'categories');
    cy.reload();
    cy.url().should('include', 'categories');
    cy.get('a[href*="/product/"]').should('have.length.greaterThan', 0);
  });
});
