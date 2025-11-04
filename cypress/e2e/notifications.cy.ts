describe('Notifications', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should show success notification when adding item to cart', () => {
    cy.get('a[href*="/product/"]').first().click();
    cy.get('[data-testid="add-to-cart-button"]').click();
    
    cy.get('[data-testid="notification-container"]').should('be.visible');
    cy.get('[data-testid="notification-success"]').should('be.visible');
    cy.contains('Item added to cart').should('be.visible');
  });

  it('should show notification with product name when adding item', () => {
    cy.get('a[href*="/product/"]').first().click();
    cy.get('h1').invoke('text').then((productTitle) => {
      cy.get('[data-testid="add-to-cart-button"]').click();
      cy.get('[data-testid="notification-success"]').should('be.visible');
      cy.contains(productTitle).should('be.visible');
    });
  });

  it('should show info notification when removing item from cart', () => {
    cy.get('a[href*="/product/"]').first().click();
    cy.get('[data-testid="add-to-cart-button"]').click();
    cy.wait(500);
    
    cy.visit('/cart');
    cy.get('[data-testid^="remove-button-"]').first().click();
    
    cy.get('[data-testid="notification-container"]').should('be.visible');
    cy.get('[data-testid="notification-info"]').should('be.visible');
    cy.contains('Item removed from cart').should('be.visible');
  });

  it('should auto-dismiss notification after 3 seconds', () => {
    cy.get('a[href*="/product/"]').first().click();
    cy.get('[data-testid="add-to-cart-button"]').click();
    
    cy.get('[data-testid="notification-success"]').should('be.visible');
    cy.wait(3100);
    cy.get('[data-testid="notification-success"]').should('not.exist');
  });

  it('should allow manual close of notification', () => {
    cy.get('a[href*="/product/"]').first().click();
    cy.get('[data-testid="add-to-cart-button"]').click();
    
    cy.get('[data-testid="notification-success"]').should('be.visible');
    cy.get('[data-testid="notification-success"]').find('button.notification-close').click();
    cy.get('[data-testid="notification-success"]').should('not.exist');
  });
});

