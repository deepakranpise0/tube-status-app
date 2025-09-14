import '@testing-library/jest-dom';

import React from 'react';

import {
  render,
  screen,
} from '@testing-library/react';

import LineCard from '../components/LineCard';

describe('LineCard', () => {
  it('renders line name and status', () => {
    render(
      <LineCard
        name="Victoria"
        status="Good Service"
      />
    );
    expect(screen.getByRole('region', { name: /Status for Victoria/i })).toBeInTheDocument();
    expect(screen.getByText(/Victoria/)).toBeVisible();
    expect(screen.getByText(/Good Service/)).toBeVisible();
  });
});