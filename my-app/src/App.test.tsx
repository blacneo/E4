import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Dynamo Wealth OS header', () => {
  render(<App />);
  const headerElement = screen.getByText(/DYNAMO WEALTH OS/i);
  expect(headerElement).toBeInTheDocument();
});
