import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import Admin from '../src/pages/Admin';
import Booking from '../src/pages/Booking';
import Contact from '../src/pages/Contact';

beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn();
  window.scrollTo = vi.fn();
});

function renderWithProviders(ui: React.ReactElement, route = '/') {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </HelmetProvider>,
  );
}

describe('Booking flow', () => {
  it('completes a full multi-step booking from service selection to confirmation', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 200 }));
    renderWithProviders(<Booking />, '/booking');

    // Step 1: Service & Practitioner
    await user.click(screen.getByRole('button', { name: /Herbal Body Wrap/ }));
    const practitioner = screen.getByLabelText('Practitioner preference');
    expect(within(practitioner).queryByRole('option', { name: 'Kenji Miller' })).toBeNull();
    await user.selectOptions(practitioner, 'Samantha Whittaker');
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    // Step 2: Date & Time (advance month if end of month has no remaining slots)
    if (!screen.queryAllByRole('button', { name: / available$/i }).length) {
      await user.click(screen.getByRole('button', { name: 'Next month' }));
    }
    const availableDays = screen.getAllByRole('button', { name: / available$/i });
    await user.click(availableDays[0]);

    const timeGroup = screen.getByRole('group', { name: 'Time' });
    const timeSlots = within(timeGroup).getAllByRole('button', { name: /AM|PM/ });
    await user.click(timeSlots[0]);
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    // Step 3: Details
    await user.type(screen.getByLabelText('First name'), 'Elara');
    await user.type(screen.getByLabelText('Last name'), 'Moss');
    await user.type(screen.getByLabelText('Email'), 'elara@example.com');
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    // Step 4: Confirm
    expect(screen.getByText('Elara Moss')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Confirm Booking' }));

    expect(await screen.findByRole('heading', { name: 'You are booked, Elara.' })).toBeTruthy();
  });
});

describe('Admin dashboard', () => {
  it('filters appointments by search query and status', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Admin />, '/admin');

    const searchInput = screen.getByLabelText('Search all admin records');
    expect(screen.getByRole('button', { name: 'More options for Phoenix Baker' })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Export' }));
    expect(screen.getByRole('status').textContent).toBe('Export is not available yet.');
    await user.type(searchInput, 'Phoenix');

    expect(screen.getAllByText('Phoenix Baker').length).toBeGreaterThan(0);
    expect(screen.queryByText('Olivia Rhye')).toBeNull();

    await user.clear(searchInput);
    await user.type(searchInput, 'Nonexistent Client');
    expect(screen.getByText('No appointments match your search.')).toBeTruthy();
  });
});

describe('Contact page', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('submits the contact form and allows sending another message', async () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    const user = userEvent.setup();
    renderWithProviders(<Contact />, '/contact');

    await user.type(screen.getByLabelText('Your name'), 'Rowan Birch');
    await user.type(screen.getByLabelText('Email address'), 'rowan@example.com');
    await user.selectOptions(screen.getByLabelText('Subject'), 'General enquiry');
    await user.type(screen.getByLabelText('Message'), 'Do you offer couples packages?');

    const submitButton = screen.getByRole('button', { name: 'Send Message' });
    fireEvent.submit(submitButton.closest('form')!);

    expect(screen.getByRole('heading', { name: 'Message received' })).toBeTruthy();
    expect(screen.getByText(/Thank you, Rowan Birch/)).toBeTruthy();

    await user.click(screen.getByRole('button', { name: 'Send another message' }));
    expect((screen.getByLabelText('Your name') as HTMLInputElement).value).toBe('');
  });

  it('renders the interactive Google Maps iframe and View Pin link when WebGL is supported', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({} as RenderingContext);

    renderWithProviders(<Contact />, '/contact');

    const iframe = screen.getByTitle('Serenova Wellness Spa location');
    const embedUrl = new URL(iframe.getAttribute('src')!);
    expect(embedUrl.hostname).toBe('google.com');
    expect(embedUrl.pathname).toBe('/maps');
    expect(embedUrl.searchParams.get('q')).toBe('44.483303,-124.082885');
    expect(embedUrl.searchParams.get('z')).toBe('16');
    expect(embedUrl.searchParams.get('output')).toBe('embed');

    const viewPinLink = screen.getByRole('link', {
      name: 'Open Serenova Wellness Spa pin in Google Maps',
    });
    const pinUrl = new URL(viewPinLink.getAttribute('href')!);
    expect(pinUrl.hostname).toBe('www.google.com');
    expect(pinUrl.pathname).toBe('/maps/search/');
    expect(pinUrl.searchParams.get('api')).toBe('1');
    expect(pinUrl.searchParams.get('query')).toBe('44.483303,-124.082885');
  });

  it('renders the static map fallback image and verified direction links when WebGL is unavailable', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

    renderWithProviders(<Contact />, '/contact');

    expect(screen.queryByTitle('Serenova Wellness Spa location')).toBeNull();

    const fallbackImg = screen.getByAltText(
      'Static map showing Serenova Wellness Spa at the end of NW Quail St in Seal Rock, OR',
    );
    expect(fallbackImg).toBeTruthy();

    const googleLink = screen.getByRole('link', { name: /Open in Google Maps/ });
    const googleUrl = new URL(googleLink.getAttribute('href')!);
    expect(googleUrl.hostname).toBe('www.google.com');
    expect(googleUrl.pathname).toBe('/maps/search/');
    expect(googleUrl.searchParams.get('api')).toBe('1');
    expect(googleUrl.searchParams.get('query')).toBe('44.483303,-124.082885');

    const appleLink = screen.getByRole('link', { name: /Open in Apple Maps/ });
    const appleUrl = new URL(appleLink.getAttribute('href')!);
    expect(appleUrl.hostname).toBe('maps.apple.com');
    expect(appleUrl.searchParams.get('ll')).toBe('44.483303,-124.082885');
    expect(appleUrl.searchParams.get('q')).toBe('Serenova Wellness Spa');
  });

  it('falls back safely when getContext throws an error', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => {
      throw new Error('WebGL blocked by browser policy');
    });

    renderWithProviders(<Contact />, '/contact');

    expect(screen.queryByTitle('Serenova Wellness Spa location')).toBeNull();
    expect(
      screen.getByAltText(
        'Static map showing Serenova Wellness Spa at the end of NW Quail St in Seal Rock, OR',
      ),
    ).toBeTruthy();
  });

  it('renders the text-only fallback card with direction links when the static map fails to load', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

    renderWithProviders(<Contact />, '/contact');

    const fallbackImg = screen.getByAltText(
      'Static map showing Serenova Wellness Spa at the end of NW Quail St in Seal Rock, OR',
    );
    fireEvent.error(fallbackImg);

    expect(
      screen.queryByAltText(
        'Static map showing Serenova Wellness Spa at the end of NW Quail St in Seal Rock, OR',
      ),
    ).toBeNull();
    expect(screen.getByText('Map preview unavailable. Open directions below:')).toBeTruthy();

    const googleLink = screen.getByRole('link', { name: /Open in Google Maps/ });
    const googleUrl = new URL(googleLink.getAttribute('href')!);
    expect(googleUrl.hostname).toBe('www.google.com');
    expect(googleUrl.searchParams.get('query')).toBe('44.483303,-124.082885');

    const appleLink = screen.getByRole('link', { name: /Open in Apple Maps/ });
    const appleUrl = new URL(appleLink.getAttribute('href')!);
    expect(appleUrl.hostname).toBe('maps.apple.com');
    expect(appleUrl.searchParams.get('ll')).toBe('44.483303,-124.082885');
    expect(appleUrl.searchParams.get('q')).toBe('Serenova Wellness Spa');
  });
});
