import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import SettingsForm from '../SettingsForm';

describe('SettingsForm (Round 1 - Vague)', () => {
  it('renders heading', () => {
    render(<SettingsForm />);
    expect(screen.getByText('User Settings')).toBeInTheDocument();
  });

  it('shows error if name is empty', () => {
    render(<SettingsForm />);
    const submitBtn = screen.getByRole('button', { name: /save settings/i });
    fireEvent.click(submitBtn);
    expect(screen.getByText('Name is required')).toBeInTheDocument();
  });
});
