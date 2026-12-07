import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../../App';

const expectedCities = [
  'Chennai',
  'Bengaluru',
  'Hyderabad',
  'Kochi',
  'Thiruvananthapuram',
  'Coimbatore',
  'Madurai',
  'Mysuru',
  'Visakhapatnam',
  'Vijayawada',
];

beforeEach(() => {
  window.sessionStorage.clear();
  window.localStorage.clear();
});

function openSignIn() {
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
}

function fillSignIn(username: string, password: string) {
  fireEvent.change(screen.getByLabelText('Username'), {
    target: { value: username },
  });
  fireEvent.change(screen.getByLabelText('Password'), {
    target: { value: password },
  });
}

function submitSignIn() {
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
}

describe('simulated sign-in', () => {
  it('requires a nonblank username and a nonempty password', () => {
    render(<App />);
    openSignIn();

    expect(screen.getByText('This is a demo simulation — no real account is created.')).toBeInTheDocument();

    const usernameInput = screen.getByLabelText('Username');
    const passwordInput = screen.getByLabelText('Password');
    expect(passwordInput).toHaveAttribute('type', 'password');
    expect(passwordInput).toHaveAttribute('autocomplete', 'off');

    fireEvent.change(usernameInput, { target: { value: '   \t  ' } });
    fireEvent.change(passwordInput, { target: { value: 'demo123' } });
    submitSignIn();

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Enter a username to continue.',
    );
    expect(screen.queryByRole('heading', { name: 'Where would you like to browse?' })).not.toBeInTheDocument();

    fireEvent.change(usernameInput, { target: { value: 'Demo User' } });
    fireEvent.change(passwordInput, { target: { value: '' } });
    submitSignIn();

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Enter a password to continue.',
    );
    expect(screen.queryByRole('heading', { name: 'Where would you like to browse?' })).not.toBeInTheDocument();
    expect(window.sessionStorage.getItem('mealmap:session:profile')).toBeNull();
  });

  it('signs in with valid credentials, proceeds to location selection, and does not store the password', () => {
    render(<App />);
    openSignIn();

    fillSignIn('  Demo Visitor  ', 'simulated-pass');
    submitSignIn();

    expect(screen.getByRole('heading', { name: 'Where would you like to browse?' })).toBeInTheDocument();
    const locationForm = screen.getByRole('group', { name: 'Sample locations' });
    const radios = within(locationForm).getAllByRole<HTMLInputElement>('radio');
    expect(radios.map((radio) => radio.value)).toEqual(expectedCities);

    const continueButton = screen.getByRole('button', {
      name: 'Continue with this location',
    });
    expect(continueButton).toBeDisabled();
    expect(window.sessionStorage.getItem('mealmap:session:profile')).toBeNull();

    fireEvent.click(screen.getByRole('radio', { name: 'Chennai (TN)' }));
    expect(continueButton).toBeEnabled();
    fireEvent.click(continueButton);

    expect(screen.getByRole('heading', { name: 'Restaurants and menus' })).toBeInTheDocument();
    expect(screen.getByText(/Welcome,.*Demo Visitor/)).toBeInTheDocument();
    expect(screen.getByText('Your location: Chennai')).toBeInTheDocument();

    const storedProfile = JSON.parse(window.sessionStorage.getItem('mealmap:session:profile') ?? 'null');
    expect(storedProfile).toMatchObject({
      domain: 'profile',
      version: 1,
      data: { displayName: 'Demo Visitor', selectedCity: 'Chennai' },
    });
    expect(storedProfile.data).not.toHaveProperty('password');
    expect(JSON.stringify(storedProfile)).not.toContain('simulated-pass');

    expect(window.localStorage.length).toBe(0);
  });

  it('shows both sign-in and sign-up buttons on the homepage', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign up' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Continue as demo' })).not.toBeInTheDocument();
  });
});

describe('simulated sign-up', () => {
  it('requires a nonblank name, nonempty email, and nonempty password', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));

    expect(screen.getByText('This is a demo simulation — no real account is created.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Create a MealMap account' })).toBeInTheDocument();

    const nameInput = screen.getByLabelText('Name');
    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');
    expect(emailInput).toHaveAttribute('type', 'email');
    expect(emailInput).toHaveAttribute('autocomplete', 'off');
    expect(passwordInput).toHaveAttribute('type', 'password');
    expect(passwordInput).toHaveAttribute('autocomplete', 'off');

    fireEvent.change(nameInput, { target: { value: '   ' } });
    fireEvent.change(emailInput, { target: { value: 'demo@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'pass123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Enter a name to continue.');

    fireEvent.change(nameInput, { target: { value: 'New User' } });
    fireEvent.change(emailInput, { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Enter an email to continue.');

    fireEvent.change(emailInput, { target: { value: 'demo@example.com' } });
    fireEvent.change(passwordInput, { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Enter a password to continue.');
    expect(window.sessionStorage.getItem('mealmap:session:profile')).toBeNull();
  });

  it('signs up with valid fields, proceeds to location selection, and does not store email or password', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: '  Signup User  ' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'fake@demo.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));

    expect(screen.getByRole('heading', { name: 'Where would you like to browse?' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('radio', { name: 'Chennai (TN)' }));
    fireEvent.click(screen.getByRole('button', { name: 'Continue with this location' }));

    expect(screen.getByRole('heading', { name: 'Restaurants and menus' })).toBeInTheDocument();
    expect(screen.getByText(/Welcome,.*Signup User/)).toBeInTheDocument();

    const storedProfile = JSON.parse(window.sessionStorage.getItem('mealmap:session:profile') ?? 'null');
    expect(storedProfile).toMatchObject({
      data: { displayName: 'Signup User', selectedCity: 'Chennai' },
    });
    expect(storedProfile.data).not.toHaveProperty('email');
    expect(storedProfile.data).not.toHaveProperty('password');
    expect(JSON.stringify(storedProfile)).not.toContain('fake@demo.com');
    expect(JSON.stringify(storedProfile)).not.toContain('secret');
  });

  it('returns to the sign-up screen from location selection via Back', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Test' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'a@b.c' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'x' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign up' }));

    expect(screen.getByRole('heading', { name: 'Where would you like to browse?' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));

    expect(screen.getByRole('heading', { name: 'Create a MealMap account' })).toBeInTheDocument();
  });
});
