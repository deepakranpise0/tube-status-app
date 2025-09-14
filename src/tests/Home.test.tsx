import React from 'react';

import {
  render,
  screen,
  waitFor,
} from '@testing-library/react';

import Home from '../pages/Home';

// Mock fetch globally using Jest
global.fetch = jest.fn(() =>
	Promise.resolve({
		json: () =>
			Promise.resolve([
				{
					id: 'victoria',
					name: 'Victoria',
					lineStatuses: [{ statusSeverityDescription: 'Good Service' }],
				},
			]),
	})
) as jest.Mock;

describe('Home Page', () => {
	it('renders tube line statuses from API', async () => {
		render(<Home />);

		await waitFor(() => {
			expect(screen.getByText(/Victoria/)).toBeInTheDocument();
			expect(screen.getByText(/Good Service/)).toBeInTheDocument();
		});
	});
});
