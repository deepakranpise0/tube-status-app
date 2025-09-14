import 'jest-axe/extend-expect';

import React from 'react';

import { axe } from 'jest-axe';

import { render } from '@testing-library/react';

import LineCard from '../components/LineCard';

test('LineCard is accessible', async () => {
	const { container } = render(
		<LineCard
			name="Victoria"
			status="Good Service"
		/>
	);
	const results = await axe(container);
	expect(results).toHaveNoViolations();
});
