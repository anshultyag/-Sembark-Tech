describe('Cart Page', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('a[href*="/product/"]').first().click();
    cy.get('[data-testid="add-to-cart-button"]').click();
    cy.wait(500);
    cy.visit('/cart');
  });

  it('should display cart items', () => {
    cy.get('h1').contains('Shopping Cart').should('be.visible');
    cy.contains('Total Items:').should('be.visible');
    cy.contains('Total Value:').should('be.visible');
  });

  it('should display product details in cart', () => {
    cy.get('.cart-item').should('be.visible');
    cy.get('.cart-item-image').should('be.visible');
    cy.get('.cart-item-title').should('be.visible');
    cy.get('.cart-item-price').should('be.visible');
    cy.get('.cart-item-quantity').should('be.visible');
    cy.get('.cart-item-subtotal').should('be.visible');
  });

  it('should remove item from cart', () => {
    cy.get('[data-testid^="remove-button-"]').first().click();
    cy.contains('Your Cart is Empty').should('be.visible');
    cy.get('footer').contains('Total Items: 0').should('be.visible');
  });

  it('should show notification when removing item', () => {
    cy.get('[data-testid^="remove-button-"]').first().click();
    cy.get('[data-testid="notification-info"]').should('be.visible');
    cy.contains('Item removed from cart').should('be.visible');
  });

  it('should navigate back to home from empty cart', () => {
    cy.get('[data-testid^="remove-button-"]').first().click();
    cy.contains('Continue Shopping').click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('should navigate to product detail from cart item', () => {
    cy.get('.cart-item-title-link').first().click();
    cy.url().should('match', /\/product\/\d+\/details/);
  });

  it('should display correct totals', () => {
    cy.get('.cart-item').then(($items) => {
      const itemCount = $items.length;
      cy.get('.summary-value').should('contain', itemCount);
    });
  });

  it('should display empty cart message when cart is empty', () => {
    cy.get('[data-testid^="remove-button-"]').first().click();
    cy.contains('Your Cart is Empty').should('be.visible');
    cy.contains('Continue Shopping').should('be.visible');
  });

  it('should handle multiple items in cart', () => {
    cy.visit('/');
    cy.get('a[href*="/product/"]').eq(1).click();
    cy.get('[data-testid="add-to-cart-button"]').click();
    cy.wait(500);
    cy.visit('/cart');
    
    cy.get('.cart-item').should('have.length', 2);
    cy.get('footer').contains('Total Items: 2').should('be.visible');
  });
});
