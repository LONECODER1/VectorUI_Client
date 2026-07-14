import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from './ErrorBoundary';
import { describe, it, expect } from 'vitest';

describe('ErrorBoundary Component', () => {
  it('renders children correctly when there is no error', () => {
    render(
      <ErrorBoundary>
        <div data-testid="child-element">Child Content</div>
      </ErrorBoundary>
    );
    
    expect(screen.getByTestId('child-element')).toBeInTheDocument();
    expect(screen.getByText('Child Content')).toBeInTheDocument();
  });
});
