import React from 'react';

import LineCard from '../components/LineCard';
import { useTubeStatus } from '../hooks/useTubeStatus';

const Home = () => {
	const { lines, isLoading, error } = useTubeStatus();

	if (error) return <div>Failed to load tube statuses</div>;

	return (
		<section
			className="status-grid"
			aria-label="Tube Line Statuses">
			{isLoading
				? Array.from({ length: 10 }).map((_, idx) => (
						<LineCard
							key={idx}
							loading
						/>
				  ))
				: lines.map((line) => (
						<LineCard
							key={line.id}
							name={line.name}
							status={
								line.lineStatuses[0]?.statusSeverityDescription || 'Unknown'
							}
						/>
				  ))}
		</section>
	);
};

export default Home;
