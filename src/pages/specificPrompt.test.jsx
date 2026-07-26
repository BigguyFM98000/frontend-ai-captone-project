import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import SpecificPromptPage from './specificPrompt';

describe('SpecificPromptPage', () => {
  it('shows validation errors for empty fields', async () => {
    const user = userEvent.setup();
    render(<SpecificPromptPage />);

    await user.click(screen.getByRole('button', { name: /save settings/i }));

    expect(screen.getByText(/full name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    expect(screen.getByText(/please confirm your password/i)).toBeInTheDocument();
  });

  it('submits successfully with valid values', async () => {
    const user = userEvent.setup();
    render(<SpecificPromptPage />);

    await user.type(screen.getByLabelText(/^full name$/i), 'Ada Lovelace');
    await user.type(screen.getByLabelText(/^email$/i), 'ada@example.com');
    await user.type(screen.getByLabelText(/^password$/i), 'SecurePass123');
    await user.type(screen.getByLabelText(/^confirm password$/i), 'SecurePass123');
    await user.click(screen.getByRole('button', { name: /save settings/i }));

    expect(screen.getByText(/settings saved successfully/i)).toBeInTheDocument();
  });
});
