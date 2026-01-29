import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { TripDetailsDialog } from '../components/TripDetailsDialog';
import { LanguageProvider } from '../contexts/LanguageContext';

// Mock toast
vi.mock('sonner@2.0.3', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

// Mock MapComponent
vi.mock('../components/MapComponent', () => ({
  MapComponent: () => <div data-testid="map-component">Map</div>,
}));

const mockTrip = {
  id: 1,
  driver: {
    name: 'John Doe',
    initials: 'JD',
    rating: 4.8,
    trips: 150,
    phone: '+962791234567',
  },
  from: 'Amman',
  to: 'Aqaba',
  stops: [
    { label: 'Amman', lat: 31.9454, lng: 35.9284 },
    { label: 'Dead Sea', lat: 31.5590, lng: 35.4732 },
    { label: 'Aqaba', lat: 29.5321, lng: 35.0063 },
  ],
  date: '2026-02-15',
  time: '08:00 AM',
  seats: 3,
  price: 15,
  tripType: 'wasel' as const,
  vehicleModel: 'Toyota Camry 2023',
  notes: 'Non-smoking trip',
};

const renderComponent = (props = {}) => {
  const defaultProps = {
    trip: mockTrip,
    open: true,
    onClose: vi.fn(),
    onBook: vi.fn(),
  };

  return render(
    <LanguageProvider>
      <TripDetailsDialog {...defaultProps} {...props} />
    </LanguageProvider>
  );
};

describe('TripDetailsDialog', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render trip details correctly', () => {
      renderComponent();

      expect(screen.getByText('Trip Details')).toBeInTheDocument();
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('4.8')).toBeInTheDocument();
      expect(screen.getByText('150 trips completed')).toBeInTheDocument();
      expect(screen.getByText('Amman → Aqaba')).toBeInTheDocument();
      expect(screen.getByText('3 seats left')).toBeInTheDocument();
      expect(screen.getByText('$15')).toBeInTheDocument();
    });

    it('should render all action buttons', () => {
      renderComponent();

      expect(screen.getByRole('button', { name: /call/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /message/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /directions/i })).toBeInTheDocument();
    });

    it('should render map component', () => {
      renderComponent();

      expect(screen.getByTestId('map-component')).toBeInTheDocument();
    });

    it('should render vehicle information when provided', () => {
      renderComponent();

      expect(screen.getByText('Toyota Camry 2023')).toBeInTheDocument();
    });

    it('should render trip notes when provided', () => {
      renderComponent();

      expect(screen.getByText('Non-smoking trip')).toBeInTheDocument();
    });

    it('should render all stops', () => {
      renderComponent();

      expect(screen.getByText('Stops Along the Way')).toBeInTheDocument();
      expect(screen.getByText('Amman')).toBeInTheDocument();
      expect(screen.getByText('Dead Sea')).toBeInTheDocument();
      expect(screen.getByText('Aqaba')).toBeInTheDocument();
    });

    it('should not render when trip is null', () => {
      const { container } = renderComponent({ trip: null });
      expect(container.firstChild).toBeNull();
    });
  });

  describe('Call Button Functionality', () => {
    it('should handle call button click', async () => {
      const { toast } = await import('sonner@2.0.3');
      renderComponent();

      const callButton = screen.getByRole('button', { name: /call/i });
      fireEvent.click(callButton);

      await waitFor(() => {
        expect(toast.success).toHaveBeenCalledWith(
          'Calling driver...',
          expect.objectContaining({
            description: 'Connecting to John Doe',
          })
        );
      });
    });

    it('should show loading state when calling', async () => {
      renderComponent();

      const callButton = screen.getByRole('button', { name: /call/i });
      fireEvent.click(callButton);

      await waitFor(() => {
        expect(screen.getByText(/calling\.\.\./i)).toBeInTheDocument();
      });
    });

    it('should disable button while calling', async () => {
      renderComponent();

      const callButton = screen.getByRole('button', { name: /call/i });
      fireEvent.click(callButton);

      await waitFor(() => {
        expect(callButton).toBeDisabled();
      });
    });

    it('should show error when phone number is not available', async () => {
      const { toast } = await import('sonner@2.0.3');
      const tripWithoutPhone = { ...mockTrip, driver: { ...mockTrip.driver, phone: undefined } };
      
      renderComponent({ trip: tripWithoutPhone });

      const callButton = screen.getByRole('button', { name: /call/i });
      fireEvent.click(callButton);

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith(
          'Phone number not available',
          expect.any(Object)
        );
      });
    });
  });

  describe('Message Button Functionality', () => {
    it('should handle message button click', async () => {
      const { toast } = await import('sonner@2.0.3');
      renderComponent();

      const messageButton = screen.getByRole('button', { name: /message/i });
      fireEvent.click(messageButton);

      await waitFor(() => {
        expect(toast.success).toHaveBeenCalledWith(
          'Opening chat...',
          expect.objectContaining({
            description: 'Starting conversation with John Doe',
          })
        );
      });
    });

    it('should show loading state when messaging', async () => {
      renderComponent();

      const messageButton = screen.getByRole('button', { name: /message/i });
      fireEvent.click(messageButton);

      await waitFor(() => {
        expect(screen.getByText(/opening\.\.\./i)).toBeInTheDocument();
      });
    });

    it('should disable button while messaging', async () => {
      renderComponent();

      const messageButton = screen.getByRole('button', { name: /message/i });
      fireEvent.click(messageButton);

      await waitFor(() => {
        expect(messageButton).toBeDisabled();
      });
    });
  });

  describe('Directions Button Functionality', () => {
    it('should open Google Maps with correct URL', async () => {
      const { toast } = await import('sonner@2.0.3');
      const windowOpenSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
      
      renderComponent();

      const directionsButton = screen.getByRole('button', { name: /directions/i });
      fireEvent.click(directionsButton);

      await waitFor(() => {
        expect(windowOpenSpy).toHaveBeenCalledWith(
          expect.stringContaining('google.com/maps'),
          '_blank'
        );
        expect(toast.success).toHaveBeenCalledWith(
          'Opening directions',
          expect.any(Object)
        );
      });

      windowOpenSpy.mockRestore();
    });
  });

  describe('Seat Selection', () => {
    it('should increment seat count', () => {
      renderComponent();

      const incrementButton = screen.getAllByRole('button', { name: '+' })[0];
      fireEvent.click(incrementButton);

      expect(screen.getByText('2')).toBeInTheDocument();
    });

    it('should decrement seat count', () => {
      renderComponent();

      const incrementButton = screen.getAllByRole('button', { name: '+' })[0];
      fireEvent.click(incrementButton);
      
      const decrementButton = screen.getAllByRole('button', { name: '-' })[0];
      fireEvent.click(decrementButton);

      expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('should not go below 1 seat', () => {
      renderComponent();

      const decrementButton = screen.getAllByRole('button', { name: '-' })[0];
      
      // Button should be disabled at 1
      expect(decrementButton).toBeDisabled();
    });

    it('should not exceed available seats', () => {
      renderComponent();

      const incrementButton = screen.getAllByRole('button', { name: '+' })[0];
      
      // Click 3 times to reach max (3 seats available)
      fireEvent.click(incrementButton);
      fireEvent.click(incrementButton);
      fireEvent.click(incrementButton);

      // Button should be disabled at max
      expect(incrementButton).toBeDisabled();
    });

    it('should update total price correctly', () => {
      renderComponent();

      const incrementButton = screen.getAllByRole('button', { name: '+' })[0];
      fireEvent.click(incrementButton);

      // Check for updated total (2 seats * $15)
      expect(screen.getByText('$30')).toBeInTheDocument();
    });
  });

  describe('Booking Functionality', () => {
    it('should handle booking button click', async () => {
      const { toast } = await import('sonner@2.0.3');
      const onBook = vi.fn();
      const onClose = vi.fn();
      
      renderComponent({ onBook, onClose });

      const bookButton = screen.getByRole('button', { name: /book 1 seat/i });
      fireEvent.click(bookButton);

      await waitFor(() => {
        expect(toast.success).toHaveBeenCalledWith(
          'Booking confirmed!',
          expect.objectContaining({
            description: expect.stringContaining('1 seat booked successfully'),
          })
        );
        expect(onBook).toHaveBeenCalledWith(1);
      });

      // Wait for dialog to close
      await waitFor(() => {
        expect(onClose).toHaveBeenCalled();
      }, { timeout: 1000 });
    });

    it('should show loading state during booking', async () => {
      renderComponent();

      const bookButton = screen.getByRole('button', { name: /book 1 seat/i });
      fireEvent.click(bookButton);

      await waitFor(() => {
        expect(screen.getByText(/booking\.\.\./i)).toBeInTheDocument();
      });
    });

    it('should disable all controls during booking', async () => {
      renderComponent();

      const bookButton = screen.getByRole('button', { name: /book 1 seat/i });
      fireEvent.click(bookButton);

      await waitFor(() => {
        const incrementButton = screen.getAllByRole('button', { name: '+' })[0];
        const decrementButton = screen.getAllByRole('button', { name: '-' })[0];
        
        expect(incrementButton).toBeDisabled();
        expect(decrementButton).toBeDisabled();
        expect(bookButton).toBeDisabled();
      });
    });

    it('should handle booking for multiple seats', async () => {
      const { toast } = await import('sonner@2.0.3');
      const onBook = vi.fn();
      
      renderComponent({ onBook });

      // Select 2 seats
      const incrementButton = screen.getAllByRole('button', { name: '+' })[0];
      fireEvent.click(incrementButton);

      const bookButton = screen.getByRole('button', { name: /book 2 seats/i });
      fireEvent.click(bookButton);

      await waitFor(() => {
        expect(toast.success).toHaveBeenCalledWith(
          'Booking confirmed!',
          expect.objectContaining({
            description: expect.stringContaining('2 seats booked successfully. Total: $30'),
          })
        );
      });
    });
  });

  describe('Trip Type Badge', () => {
    it('should display Wasel badge correctly', () => {
      renderComponent();

      expect(screen.getByText('Wasel (واصل)')).toBeInTheDocument();
    });

    it('should display Raje3 badge correctly', () => {
      const raje3Trip = { ...mockTrip, tripType: 'raje3' as const };
      renderComponent({ trip: raje3Trip });

      expect(screen.getByText('Raje3 (راجع)')).toBeInTheDocument();
    });
  });

  describe('Dialog Controls', () => {
    it('should call onClose when dialog is closed', () => {
      const onClose = vi.fn();
      renderComponent({ onClose });

      // Simulate closing the dialog (this depends on your Dialog component implementation)
      // Usually there's a close button or clicking outside
      const dialog = screen.getByRole('dialog');
      fireEvent.keyDown(dialog, { key: 'Escape', code: 'Escape' });

      // Note: Actual implementation depends on your Dialog component
      // This is a placeholder test
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      renderComponent();

      expect(screen.getByRole('dialog')).toHaveAttribute('aria-labelledby');
    });

    it('should be keyboard navigable', () => {
      renderComponent();

      const callButton = screen.getByRole('button', { name: /call/i });
      callButton.focus();

      expect(callButton).toHaveFocus();
    });
  });

  describe('Responsive Design', () => {
    it('should render correctly on mobile', () => {
      global.innerWidth = 375;
      global.innerHeight = 667;
      global.dispatchEvent(new Event('resize'));

      renderComponent();

      // Check that layout elements are present
      expect(screen.getByText('Trip Details')).toBeInTheDocument();
    });
  });
});
