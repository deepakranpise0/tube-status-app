import './scss/LineCard.scss';

import React from 'react';

interface Props {
	name?: string;
	status?: string;
	loading?: boolean; // new prop
}

type LineName =
	| 'Bakerloo'
	| 'Central'
	| 'Circle'
	| 'District'
	| 'Jubilee'
	| 'Metropolitan'
	| 'Northern'
	| 'Piccadilly'
	| 'Victoria'
	| 'Waterloo & City'
	| 'Hammersmith & City';

const getLineColor = (name: string) => {
	const lineColors: Record<LineName, string> = {
		Bakerloo: '#B36305',
		Central: '#E32017',
		Circle: '#FFD300',
		District: '#007229',
		Jubilee: '#A0A5A9',
		Metropolitan: '#9B0056',
		Northern: '#000000',
		Piccadilly: '#003688',
		Victoria: '#0098D4',
		'Waterloo & City': '#95CDBA',
		'Hammersmith & City': '#F3A9BB',
	};
	return (lineColors as Record<string, string>)[name!] || '#858282ff';
};

const LineCard: React.FC<Props> = ({ name, status, loading = false }) => {
	return (
		<div
			className="line-card"
			role="region"
			aria-label={`Status for ${name || 'Loading'}`}>
			{loading ? (
				<>
					<div
						className="skeleton-strip skeleton"
						aria-hidden="true"
					/>
					<div className="line-content">
						<div className="skeleton-text skeleton" />
					</div>
				</>
			) : (
				<>
					<div
						style={{ backgroundColor: getLineColor(name!) }}
						className="line-strip"
						aria-hidden="true"
					/>
					<div className="line-content">
						<p>
							<b>{`${name}: `}</b>
							<span className="status-text">{status}</span>
						</p>
					</div>
				</>
			)}
		</div>
	);
};


export default LineCard;
