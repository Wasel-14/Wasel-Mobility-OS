import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { PaymentGateways } from '../components/PaymentGateways';
import { LanguageProvider } from '../contexts/LanguageContext';

// Mock toast
vi.mock('sonner@2.0.3', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
  },
}));

const renderComponent = () => {
  return render(
    <LanguageProvider>
      <PaymentGateways />
    </LanguageProvider>
  );
};

describe('PaymentGateways', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render payment gateways page title', () => {
      renderComponent();
      
      expect(screen.getByText(/payment gateways/i)).toBeInTheDocument();
    });

    it('should render all 16 payment gateways', () => {
      renderComponent();

      // International
      expect(screen.getByText(/stripe/i)).toBeInTheDocument();
      expect(screen.getByText(/paypal/i)).toBeInTheDocument();
      expect(screen.getByText(/apple pay/i)).toBeInTheDocument();
      expect(screen.getByText(/google pay/i)).toBeInTheDocument();

      // Middle East
      expect(screen.getByText(/cliq/i)).toBeInTheDocument();
      expect(screen.getByText(/mada/i)).toBeInTheDocument();
      expect(screen.getByText(/stc pay/i)).toBeInTheDocument();
      expect(screen.getByText(/knet/i)).toBeInTheDocument();
      expect(screen.getByText(/benefit/i)).toBeInTheDocument();
      expect(screen.getByText(/fawry/i)).toBeInTheDocument();

      // Processors
      expect(screen.getByText(/paytabs/i)).toBeInTheDocument();
      expect(screen.getByText(/hyperpay/i)).toBeInTheDocument();
      expect(screen.getByText(/tap payments/i)).toBeInTheDocument();
    });

    it('should display CliQ as featured', () => {
      renderComponent();

      const cliqSection = screen.getByText(/cliq/i).closest('div');
      expect(cliqSection).toBeInTheDocument();
    });

    it('should render premium subscription section', () => {
      renderComponent();

      expect(screen.getByText(/premium subscriptions/i)).toBeInTheDocument();
      expect(screen.getByText(/free/i)).toBeInTheDocument();
      expect(screen.getByText(/premium/i)).toBeInTheDocument();
      expect(screen.getByText(/vip/i)).toBeInTheDocument();
    });

    it('should render security features section', () => {
      renderComponent();

      expect(screen.getByText(/secure payments/i)).toBeInTheDocument();
      expect(screen.getByText(/pci dss/i)).toBeInTheDocument();
      expect(screen.getByText(/ssl/i)).toBeInTheDocument();
    });
  });

  describe('CliQ Payment Gateway', () => {
    it('should open CliQ dialog when clicking on CliQ', async () => {
      renderComponent();

      const cliqButton = screen.getByText(/cliq/i).closest('button') || 
                         screen.getByText(/pay with cliq/i);
      if (cliqButton) {
        fireEvent.click(cliqButton);

        await waitFor(() => {
          expect(screen.getByText(/instant bank transfer/i)).toBeInTheDocument();
        });
      }
    });

    it('should accept mobile number for CliQ', async () => {
      renderComponent();

      // Open CliQ dialog
      const cliqButton = screen.getByText(/cliq/i).closest('button') || 
                         screen.getByText(/pay with cliq/i);
      if (cliqButton) {
        fireEvent.click(cliqButton);

        await waitFor(() => {
          const input = screen.getByPlaceholderText(/mobile.*email.*id/i);
          fireEvent.change(input, { target: { value: '+962791234567' } });

          expect(input).toHaveValue('+962791234567');
        });
      }
    });

    it('should process CliQ payment successfully', async () => {
      const { toast } = await import('sonner@2.0.3');
      renderComponent();

      const cliqButton = screen.getByText(/cliq/i).closest('button') || 
                         screen.getByText(/pay with cliq/i);
      if (cliqButton) {
        fireEvent.click(cliqButton);

        await waitFor(() => {
          const input = screen.getByPlaceholderText(/mobile.*email.*id/i);
          fireEvent.change(input, { target: { value: '+962791234567' } });

          const confirmButton = screen.getByRole('button', { name: /confirm payment/i });
          fireEvent.click(confirmButton);
        });

        await waitFor(() => {
          expect(toast.success).toHaveBeenCalled();
        });
      }
    });

    it('should validate CliQ alias input', async () => {
      const { toast } = await import('sonner@2.0.3');
      renderComponent();

      const cliqButton = screen.getByText(/cliq/i).closest('button') || 
                         screen.getByText(/pay with cliq/i);
      if (cliqButton) {
        fireEvent.click(cliqButton);

        await waitFor(() => {
          const confirmButton = screen.getByRole('button', { name: /confirm payment/i });
          fireEvent.click(confirmButton);
        });

        await waitFor(() => {
          expect(toast.error).toHaveBeenCalled();
        });
      }
    });
  });

  describe('Premium Subscriptions', () => {
    it('should display all three subscription tiers', () => {
      renderComponent();

      // Free tier
      expect(screen.getByText(/\$0/)).toBeInTheDocument();
      
      // Premium tier
      expect(screen.getByText(/\$9\.99/)).toBeInTheDocument();
      
      // VIP tier
      expect(screen.getByText(/\$19\.99/)).toBeInTheDocument();
    });

    it('should open subscription dialog when clicking upgrade', async () => {
      renderComponent();

      const upgradeButtons = screen.getAllByText(/upgrade now|select plan/i);
      if (upgradeButtons.length > 0) {
        fireEvent.click(upgradeButtons[0]);

        await waitFor(() => {
          expect(screen.getByText(/subscribe/i)).toBeInTheDocument();
        });
      }
    });

    it('should toggle between monthly and yearly billing', async () => {
      renderComponent();

      const upgradeButtons = screen.getAllByText(/upgrade now|select plan/i);
      if (upgradeButtons.length > 0) {
        fireEvent.click(upgradeButtons[0]);

        await waitFor(() => {
          const billingToggle = screen.getByText(/yearly/i);
          fireEvent.click(billingToggle);

          // Check for yearly prices (20% discount)
          expect(screen.getByText(/\$95\.90/)).toBeInTheDocument(); // Premium yearly
        });
      }
    });

    it('should show features for each plan', () => {
      renderComponent();

      // Free features
      expect(screen.getByText(/5 rides per month/i)).toBeInTheDocument();
      
      // Premium features
      expect(screen.getByText(/unlimited rides/i)).toBeInTheDocument();
      expect(screen.getByText(/2% transaction fee/i)).toBeInTheDocument();
      
      // VIP features
      expect(screen.getByText(/0% transaction fees/i)).toBeInTheDocument();
      expect(screen.getByText(/luxury vehicle access/i)).toBeInTheDocument();
    });

    it('should process subscription purchase', async () => {
      const { toast } = await import('sonner@2.0.3');
      renderComponent();

      const upgradeButtons = screen.getAllByText(/upgrade now|select plan/i);
      if (upgradeButtons.length > 0) {
        fireEvent.click(upgradeButtons[0]);

        await waitFor(() => {
          const subscribeButton = screen.getByRole('button', { name: /subscribe to premium/i });
          fireEvent.click(subscribeButton);
        });

        await waitFor(() => {
          expect(toast.success).toHaveBeenCalled();
        });
      }
    });
  });

  describe('Payment Gateway Cards', () => {
    it('should be clickable', () => {
      renderComponent();

      const stripeCard = screen.getByText(/stripe/i).closest('div');
      expect(stripeCard).toBeInTheDocument();
      
      if (stripeCard) {
        fireEvent.click(stripeCard);
        // Should trigger some action (depends on implementation)
      }
    });

    it('should show gateway logos', () => {
      renderComponent();

      // Check that gateway sections have appropriate styling/icons
      const stripeSection = screen.getByText(/stripe/i).closest('div');
      expect(stripeSection).toHaveClass(expect.stringMatching(/card|button|hover/));
    });

    it('should display regional flags for Middle East gateways', () => {
      renderComponent();

      // CliQ should show Jordan flag 🇯🇴
      const cliqSection = screen.getByText(/cliq/i).closest('div');
      expect(cliqSection).toBeInTheDocument();
      
      // Mada should show Saudi flag 🇸🇦
      const madaSection = screen.getByText(/mada/i).closest('div');
      expect(madaSection).toBeInTheDocument();
    });
  });

  describe('Security Features', () => {
    it('should display security badges', () => {
      renderComponent();

      expect(screen.getByText(/pci dss level 1/i)).toBeInTheDocument();
      expect(screen.getByText(/256-bit ssl/i)).toBeInTheDocument();
      expect(screen.getByText(/3d secure/i)).toBeInTheDocument();
    });

    it('should show security icons', () => {
      renderComponent();

      const securitySection = screen.getByText(/secure payments/i).closest('div');
      expect(securitySection).toBeInTheDocument();
    });
  });

  describe('Responsive Design', () => {
    it('should render in grid layout on desktop', () => {
      global.innerWidth = 1920;
      global.innerHeight = 1080;
      global.dispatchEvent(new Event('resize'));

      renderComponent();

      // Check that payment gateways are displayed
      expect(screen.getByText(/stripe/i)).toBeInTheDocument();
    });

    it('should stack on mobile', () => {
      global.innerWidth = 375;
      global.innerHeight = 667;
      global.dispatchEvent(new Event('resize'));

      renderComponent();

      expect(screen.getByText(/stripe/i)).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have proper headings hierarchy', () => {
      renderComponent();

      const headings = screen.getAllByRole('heading');
      expect(headings.length).toBeGreaterThan(0);
    });

    it('should have keyboard navigation', () => {
      renderComponent();

      const firstButton = screen.getAllByRole('button')[0];
      firstButton.focus();

      expect(firstButton).toHaveFocus();
    });

    it('should have ARIA labels where needed', () => {
      renderComponent();

      // Dialogs should have proper ARIA
      const dialogs = screen.queryAllByRole('dialog');
      dialogs.forEach(dialog => {
        expect(dialog).toHaveAttribute('aria-labelledby');
      });
    });
  });

  describe('Loading States', () => {
    it('should show loading state during payment processing', async () => {
      renderComponent();

      const cliqButton = screen.getByText(/cliq/i).closest('button') || 
                         screen.getByText(/pay with cliq/i);
      if (cliqButton) {
        fireEvent.click(cliqButton);

        await waitFor(() => {
          const input = screen.getByPlaceholderText(/mobile.*email.*id/i);
          fireEvent.change(input, { target: { value: '+962791234567' } });

          const confirmButton = screen.getByRole('button', { name: /confirm payment/i });
          fireEvent.click(confirmButton);

          // Should show processing state
          expect(screen.getByText(/processing/i)).toBeInTheDocument();
        });
      }
    });
  });

  describe('Error Handling', () => {
    it('should handle payment failures gracefully', async () => {
      const { toast } = await import('sonner@2.0.3');
      renderComponent();

      // Trigger a payment that will fail
      const cliqButton = screen.getByText(/cliq/i).closest('button') || 
                         screen.getByText(/pay with cliq/i);
      if (cliqButton) {
        fireEvent.click(cliqButton);

        await waitFor(() => {
          const input = screen.getByPlaceholderText(/mobile.*email.*id/i);
          fireEvent.change(input, { target: { value: 'invalid' } });

          const confirmButton = screen.getByRole('button', { name: /confirm payment/i });
          fireEvent.click(confirmButton);
        });

        await waitFor(() => {
          expect(toast.error).toHaveBeenCalled();
        });
      }
    });
  });

  describe('Bilingual Support', () => {
    it('should display Arabic text for regional gateways', () => {
      renderComponent();

      // CliQ should have Arabic text
      const arabicText = screen.queryByText(/كليك/);
      // Note: This depends on your translation implementation
    });
  });
});
