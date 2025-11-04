describe('Product Detail Page', () => {
  beforeEach(() => {
    cy.visit('/product/1/details');
  });

  it('should display product details', () => {
    cy.contains('Back to Home').should('be.visible');
    cy.get('h1').should('exist');
    cy.contains('$').should('be.visible');
    cy.contains('Description').should('be.visible');
    cy.get('[data-testid="add-to-cart-button"]').should('be.visible');
  });

  it('should display product image', () => {
    cy.get('.product-image').should('be.visible');
    cy.get('.product-image').should('have.attr', 'src');
  });

  it('should display product title, price, category, and rating', () => {
    cy.get('.product-title').should('be.visible');
    cy.get('.price').should('be.visible');
    cy.get('.category-badge').should('be.visible');
    cy.get('.rating-text').should('be.visible');
  });

  it('should add product to cart', () => {
    cy.get('[data-testid="add-to-cart-button"]').click();
    cy.get('nav').contains('Cart (1)').should('be.visible');
    cy.get('footer').contains('Total Items: 1').should('be.visible');
  });

  it('should show notification when adding to cart', () => {
    cy.get('[data-testid="add-to-cart-button"]').click();
    cy.get('[data-testid="notification-success"]').should('be.visible');
    cy.contains('Item added to cart').should('be.visible');
  });

  it('should update cart count when adding same product multiple times', () => {
    cy.get('[data-testid="add-to-cart-button"]').click();
    cy.wait(500);
    cy.get('[data-testid="add-to-cart-button"]').click();
    cy.get('nav').contains('Cart (2)').should('be.visible');
    cy.get('footer').contains('Total Items: 2').should('be.visible');
  });

  it('should navigate back to home page', () => {
    cy.contains('Back to Home').click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('should handle invalid product ID', () => {
    cy.visit('/product/99999/details');
    cy.contains('Product not found').should('be.visible');
    cy.contains('Back to Home').should('be.visible');
  });
});
