import { describe, it, expect, beforeEach } from 'vitest';

/**
 * END-TO-END USER JOURNEY TESTS
 * 
 * These tests simulate complete user workflows from start to finish.
 * They ensure all features work together seamlessly.
 */

describe('E2E: Complete User Journeys', () => {
  beforeEach(() => {
    // Reset application state before each test
    cy.clearLocalStorage();
    cy.clearCookies();
  });

  describe('Journey 1: New User Signs Up and Books First Ride', () => {
    it('should complete full booking flow', () => {
      // 1. Visit landing page
      cy.visit('/');
      cy.contains('Welcome to Wassel').should('be.visible');

      // 2. Click Sign Up
      cy.contains('Sign Up').click();
      cy.url().should('include', '/auth');

      // 3. Fill registration form
      cy.get('input[name="email"]').type('newuser@example.com');
      cy.get('input[name="password"]').type('SecurePassword123!');
      cy.get('input[name="firstName"]').type('John');
      cy.get('input[name="lastName"]').type('Doe');
      cy.get('input[name="phone"]').type('+962791234567');
      cy.get('button[type="submit"]').click();

      // 4. Verify email notification
      cy.contains('Verification email sent').should('be.visible');

      // 5. Navigate to dashboard
      cy.url().should('include', '/dashboard');
      cy.contains('Welcome, John').should('be.visible');

      // 6. Search for a ride
      cy.contains('Find Ride').click();
      cy.get('input[placeholder*="From"]').type('Amman');
      cy.get('input[placeholder*="To"]').type('Aqaba');
      cy.get('input[type="date"]').type('2026-02-15');
      cy.get('button').contains('Search').click();

      // 7. Wait for results
      cy.contains('Available Trips').should('be.visible');
      cy.get('[data-testid="trip-card"]').should('have.length.at.least', 1);

      // 8. View trip details
      cy.get('[data-testid="trip-card"]').first().click();
      cy.contains('Trip Details').should('be.visible');
      cy.get('[data-testid="map-component"]').should('be.visible');

      // 9. Call driver (test button functionality)
      cy.contains('button', 'Call').should('not.be.disabled');
      cy.contains('button', 'Call').click();
      cy.contains('Calling driver').should('be.visible');

      // 10. Message driver
      cy.contains('button', 'Message').click();
      cy.contains('Opening chat').should('be.visible');

      // 11. Select seats
      cy.get('button').contains('+').click();
      cy.contains('2').should('be.visible');
      cy.contains('Total Price').parent().contains('$30').should('be.visible');

      // 12. Book ride
      cy.contains('button', 'Book 2 Seats').click();
      cy.contains('Booking confirmed').should('be.visible');

      // 13. Verify booking appears in My Trips
      cy.contains('My Trips').click();
      cy.contains('Upcoming').should('be.visible');
      cy.get('[data-testid="trip-card"]').should('contain', 'Amman');
    });
  });

  describe('Journey 2: Driver Offers and Manages Ride', () => {
    it('should complete driver flow', () => {
      // 1. Login as driver
      cy.visit('/');
      cy.contains('Login').click();
      cy.get('input[name="email"]').type('driver@example.com');
      cy.get('input[name="password"]').type('DriverPass123!');
      cy.get('button[type="submit"]').click();

      // 2. Navigate to Offer Ride
      cy.contains('Offer Ride').click();
      cy.url().should('include', '/offer-ride');

      // 3. Fill ride details
      cy.get('input[placeholder*="From"]').type('Amman');
      cy.get('input[placeholder*="To"]').type('Aqaba');
      
      // 4. Add stops
      cy.contains('Add Stop').click();
      cy.get('input[placeholder*="Stop"]').type('Dead Sea');
      
      // 5. Set date and time
      cy.get('input[type="date"]').type('2026-02-15');
      cy.get('input[type="time"]').type('08:00');

      // 6. Set seats and price
      cy.get('input[name="seats"]').clear().type('3');
      cy.get('input[name="price"]').clear().type('15');

      // 7. Select vehicle
      cy.get('select[name="vehicle"]').select('Toyota Camry 2023');

      // 8. Set preferences
      cy.get('input[type="checkbox"][value="no-smoking"]').check();

      // 9. Preview route on map
      cy.contains('Preview Route').click();
      cy.get('[data-testid="map-component"]').should('be.visible');

      // 10. Publish ride
      cy.contains('button', 'Publish Ride').click();
      cy.contains('Ride published successfully').should('be.visible');

      // 11. Check My Trips
      cy.contains('My Trips').click();
      cy.contains('As Driver').click();
      cy.get('[data-testid="trip-card"]').should('contain', 'Amman → Aqaba');

      // 12. View booking requests
      cy.get('[data-testid="trip-card"]').first().click();
      cy.contains('Booking Requests').should('be.visible');

      // 13. Accept booking
      cy.contains('button', 'Accept').first().click();
      cy.contains('Booking accepted').should('be.visible');

      // 14. Start trip
      cy.contains('Start Trip').click();
      cy.contains('Trip started').should('be.visible');

      // 15. View live tracking
      cy.contains('Live Tracking').should('be.visible');
      cy.get('[data-testid="map-component"]').should('be.visible');
    });
  });

  describe('Journey 3: User Subscribes to Premium', () => {
    it('should complete premium subscription flow', () => {
      // 1. Login
      cy.visit('/');
      cy.contains('Login').click();
      cy.get('input[name="email"]').type('user@example.com');
      cy.get('input[name="password"]').type('UserPass123!');
      cy.get('button[type="submit"]').click();

      // 2. Navigate to Payment Gateways
      cy.contains('Payment Gateways').click();
      cy.url().should('include', '/payment-gateways');

      // 3. View premium plans
      cy.contains('Premium Subscriptions').should('be.visible');
      cy.contains('$9.99/month').should('be.visible');
      cy.contains('$19.99/month').should('be.visible');

      // 4. Select Premium plan
      cy.contains('Premium').parent().contains('Upgrade Now').click();
      cy.contains('Subscribe to Premium').should('be.visible');

      // 5. Toggle to yearly billing
      cy.contains('Yearly').click();
      cy.contains('$95.90').should('be.visible');
      cy.contains('Save 20%').should('be.visible');

      // 6. Select CliQ payment
      cy.contains('Pay with CliQ').click();
      cy.contains('CliQ Instant Transfer').should('be.visible');

      // 7. Enter CliQ alias
      cy.get('input[placeholder*="mobile"]').type('+962791234567');

      // 8. Confirm payment
      cy.contains('button', 'Confirm Payment').click();
      cy.contains('Processing').should('be.visible');

      // 9. Verify subscription activated
      cy.contains('Subscription activated', { timeout: 5000 }).should('be.visible');

      // 10. Check profile shows Premium badge
      cy.contains('Profile').click();
      cy.contains('Premium Member').should('be.visible');

      // 11. Verify reduced transaction fees
      cy.contains('2% transaction fee').should('be.visible');
    });
  });

  describe('Journey 4: Emergency SOS Usage', () => {
    it('should handle emergency situation', () => {
      // 1. Login and start a trip
      cy.visit('/');
      cy.contains('Login').click();
      cy.get('input[name="email"]').type('user@example.com');
      cy.get('input[name="password"]').type('UserPass123!');
      cy.get('button[type="submit"]').click();

      // 2. Navigate to active trip
      cy.contains('My Trips').click();
      cy.contains('Active').click();
      cy.get('[data-testid="active-trip"]').first().click();

      // 3. View live tracking
      cy.contains('Track Live').click();
      cy.get('[data-testid="map-component"]').should('be.visible');
      cy.contains('ETA').should('be.visible');

      // 4. Trigger Emergency SOS
      cy.contains('button', 'Emergency SOS').click();
      cy.contains('Are you sure').should('be.visible');

      // 5. Confirm emergency
      cy.contains('button', 'Confirm').click();
      cy.contains('Emergency services notified').should('be.visible');

      // 6. Verify location shared
      cy.contains('Location shared').should('be.visible');

      // 7. Verify emergency contacts notified
      cy.contains('Emergency contacts notified').should('be.visible');
    });
  });

  describe('Journey 5: Bilingual Experience', () => {
    it('should switch languages seamlessly', () => {
      // 1. Start in English
      cy.visit('/');
      cy.contains('Welcome to Wassel').should('be.visible');

      // 2. Login
      cy.contains('Login').click();
      cy.get('input[name="email"]').type('user@example.com');
      cy.get('input[name="password"]').type('UserPass123!');
      cy.get('button[type="submit"]').click();

      // 3. Navigate to Settings
      cy.contains('Settings').click();

      // 4. Switch to Arabic
      cy.contains('Language').click();
      cy.contains('العربية').click();

      // 5. Verify UI flips to RTL
      cy.get('html').should('have.attr', 'dir', 'rtl');
      cy.contains('مرحباً').should('be.visible');

      // 6. Navigate app in Arabic
      cy.contains('البحث عن رحلة').click();
      cy.get('input[placeholder*="من"]').should('be.visible');

      // 7. Search for ride in Arabic
      cy.get('input[placeholder*="من"]').type('عمان');
      cy.get('input[placeholder*="إلى"]').type('العقبة');
      cy.contains('button', 'بحث').click();

      // 8. View results in Arabic
      cy.contains('الرحلات المتاحة').should('be.visible');

      // 9. Switch back to English
      cy.contains('Settings').click();
      cy.contains('اللغة').click();
      cy.contains('English').click();

      // 10. Verify UI flips back to LTR
      cy.get('html').should('have.attr', 'dir', 'ltr');
      cy.contains('Available Trips').should('be.visible');
    });
  });

  describe('Journey 6: Multi-Service Usage', () => {
    it('should use different services', () => {
      // Login
      cy.visit('/');
      cy.contains('Login').click();
      cy.get('input[name="email"]').type('user@example.com');
      cy.get('input[name="password"]').type('UserPass123!');
      cy.get('button[type="submit"]').click();

      // Test Package Delivery
      cy.contains('Package Delivery').click();
      cy.contains('Send Package').should('be.visible');
      cy.get('select[name="packageSize"]').select('Medium');
      cy.get('input[name="pickupAddress"]').type('Amman, Jordan');
      cy.get('input[name="deliveryAddress"]').type('Aqaba, Jordan');
      cy.contains('Get Quote').click();
      cy.contains('Estimated Cost').should('be.visible');

      // Test Pet Transport
      cy.contains('Pet Transport').click();
      cy.contains('Transport Your Pet').should('be.visible');
      cy.get('select[name="petType"]').select('Dog');
      cy.get('input[name="petWeight"]').type('15');

      // Test Medical Transport
      cy.contains('Medical Transport').click();
      cy.contains('Medical Transportation').should('be.visible');
      cy.get('input[type="checkbox"][value="wheelchair"]').check();

      // Test Luxury Rides
      cy.contains('Luxury Rides').click();
      cy.contains('Premium Experience').should('be.visible');
      cy.contains('Mercedes S-Class').should('be.visible');
    });
  });
});

describe('E2E: Performance and Reliability', () => {
  it('should load pages quickly', () => {
    cy.visit('/', {
      onBeforeLoad: (win) => {
        win.performance.mark('start');
      },
    });

    cy.window().then((win) => {
      win.performance.mark('end');
      win.performance.measure('pageLoad', 'start', 'end');
      const measure = win.performance.getEntriesByName('pageLoad')[0];
      
      // Page should load in under 3 seconds
      expect(measure.duration).to.be.lessThan(3000);
    });
  });

  it('should handle network failures gracefully', () => {
    // Simulate offline mode
    cy.visit('/');
    cy.window().then((win) => {
      win.dispatchEvent(new Event('offline'));
    });

    cy.contains('You are offline').should('be.visible');

    // Simulate back online
    cy.window().then((win) => {
      win.dispatchEvent(new Event('online'));
    });

    cy.contains('Back online').should('be.visible');
  });

  it('should recover from API errors', () => {
    // Mock API failure
    cy.intercept('POST', '**/api/**', {
      statusCode: 500,
      body: { error: 'Internal Server Error' },
    }).as('apiError');

    cy.visit('/');
    cy.contains('Login').click();
    cy.get('input[name="email"]').type('user@example.com');
    cy.get('input[name="password"]').type('UserPass123!');
    cy.get('button[type="submit"]').click();

    cy.wait('@apiError');
    cy.contains('Something went wrong').should('be.visible');
    cy.contains('Try again').should('be.visible');
  });
});

describe('E2E: Security', () => {
  it('should protect authenticated routes', () => {
    // Try to access protected route without authentication
    cy.visit('/dashboard');
    cy.url().should('include', '/auth');
    cy.contains('Please login').should('be.visible');
  });

  it('should prevent XSS attacks', () => {
    cy.visit('/');
    cy.contains('Login').click();
    
    // Try to inject script
    cy.get('input[name="email"]').type('<script>alert("XSS")</script>');
    cy.get('input[name="password"]').type('password');
    cy.get('button[type="submit"]').click();

    // Script should not execute
    cy.on('window:alert', () => {
      throw new Error('XSS vulnerability detected!');
    });
  });

  it('should enforce HTTPS', () => {
    cy.visit('/');
    cy.location('protocol').should('eq', 'https:');
  });
});
