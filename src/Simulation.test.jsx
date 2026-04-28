import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Simulation from './pages/Simulation';
import { describe, it, expect } from 'vitest';

describe('Simulation Page Eligibility Check', () => {
  it('prevents user from voting if age is under 18', () => {
    render(
      <BrowserRouter>
        <Simulation />
      </BrowserRouter>
    );

    const input = screen.getByPlaceholderText(/Enter your age/i);
    const button = screen.getByText(/Verify Age/i);

    fireEvent.change(input, { target: { value: '16' } });
    fireEvent.click(button);

    expect(screen.getByText(/Not Eligible Yet/i)).toBeInTheDocument();
  });

  it('allows user to vote if age is 18 or older', () => {
    render(
      <BrowserRouter>
        <Simulation />
      </BrowserRouter>
    );

    const input = screen.getByPlaceholderText(/Enter your age/i);
    const button = screen.getByText(/Verify Age/i);

    fireEvent.change(input, { target: { value: '18' } });
    fireEvent.click(button);

    expect(screen.getByText(/Cast Your Vote/i)).toBeInTheDocument();
  });
});
