import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import SettingsForm from '../SettingsForm';

describe('SettingsForm (Round 2 - Precise Workflow)', () => {
  it('renders all form input fields with initial default values', () => {
    render(<SettingsForm />);

    expect(screen.getByRole('heading', { name: /account settings/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toHaveValue('Jane Doe');
    expect(screen.getByLabelText(/email address/i)).toHaveValue('jane.doe@example.com');
    expect(screen.getByLabelText(/bio \/ summary/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /save settings/i })).toBeInTheDocument();
  });

  it('displays ARIA alert errors when required fields are cleared', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const nameInput = screen.getByLabelText(/full name/i);
    await user.clear(nameInput);
    await user.click(screen.getByRole('button', { name: /save settings/i }));

    await waitFor(() => {
      const alert = screen.getByText(/full name must be at least 2 characters/i);
      expect(alert).toBeInTheDocument();
      expect(alert).toHaveAttribute('role', 'alert');
    });

    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
  });

  it('validates email format strictly using Zod schema', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const emailInput = screen.getByLabelText(/email address/i);
    await user.clear(emailInput);
    await user.type(emailInput, 'invalid-email-address');

    await user.click(screen.getByRole('button', { name: /save settings/i }));

    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    });

    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
  });

  it('enforces character limits on bio textarea', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const bioInput = screen.getByLabelText(/bio \/ summary/i);
    await user.clear(bioInput);
    const longBio = 'a'.repeat(205);
    await user.type(bioInput, longBio);

    await user.click(screen.getByRole('button', { name: /save settings/i }));

    await waitFor(() => {
      expect(screen.getByText(/bio must not exceed 200 characters/i)).toBeInTheDocument();
    });

    expect(bioInput).toHaveAttribute('aria-invalid', 'true');
  });

  it('handles successful submission with loading state and aria live region', async () => {
    const user = userEvent.setup();
    const handleSuccess = vi.fn();
    render(<SettingsForm onSaveSuccess={handleSuccess} />);

    const submitBtn = screen.getByRole('button', { name: /save settings/i });
    await user.click(submitBtn);

    // Verify loading state aria attributes
    expect(screen.getByRole('button', { name: /saving settings/i })).toHaveAttribute('aria-busy', 'true');

    // Wait for submission completion
    await waitFor(
      () => {
        expect(screen.getByRole('status')).toBeInTheDocument();
      },
      { timeout: 2000 }
    );

    expect(screen.getByText(/settings updated successfully/i)).toBeInTheDocument();
    expect(handleSuccess).toHaveBeenCalledWith(
      expect.objectContaining({
        fullName: 'Jane Doe',
        email: 'jane.doe@example.com',
      })
    );
  });

  it('allows resetting dirty form values to default state', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const nameInput = screen.getByLabelText(/full name/i);
    await user.clear(nameInput);
    await user.type(nameInput, 'John Modified');

    expect(screen.getByText(/unsaved changes/i)).toBeInTheDocument();

    const resetBtn = screen.getByRole('button', { name: /reset defaults/i });
    await user.click(resetBtn);

    expect(nameInput).toHaveValue('Jane Doe');
    expect(screen.queryByText(/unsaved changes/i)).not.toBeInTheDocument();
  });
});
