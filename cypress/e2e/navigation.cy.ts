describe('Navigation', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should display navigation bar', () => {
    cy.get('nav').should('be.visible');
    cy.contains('Products').should('be.visible');
    cy.contains('Cart').should('be.visible');
  });

  it('should navigate to cart page', () => {
    cy.contains('Cart').click();
    cy.url().should('include', '/cart');
    cy.contains('Your Cart is Empty').should('be.visible');
  });

  it('should display cart count in navigation', () => {
    cy.get('a[href*="/product/"]').first().click();
    cy.get('[data-testid="add-to-cart-button"]').click();
    cy.wait(500);
    cy.get('nav').contains('Cart (1)').should('be.visible');
  });

  it('should navigate to home from navigation', () => {
    cy.visit('/cart');
    cy.contains('Products').click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('should display footer with cart totals', () => {
    cy.get('footer').should('be.visible');
    cy.contains('Total Items:').should('be.visible');
    cy.contains('Total Value:').should('be.visible');
  });

  it('should update footer totals when cart changes', () => {
    cy.get('footer').contains('Total Items: 0').should('be.visible');
    cy.get('a[href*="/product/"]').first().click();
    cy.get('[data-testid="add-to-cart-button"]').click();
    cy.wait(500);
    cy.get('footer').contains('Total Items: 1').should('be.visible');
  });
});

