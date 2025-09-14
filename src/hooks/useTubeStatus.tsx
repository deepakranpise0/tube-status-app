import {
  useEffect,
  useState,
} from 'react';

import type { Line } from '../types/LineStatus';

const API_URL = import.meta.env.VITE_TFL_API_URL;
const APP_ID = import.meta.env.VITE_TFL_APP_ID;
const APP_KEY = import.meta.env.VITE_TFL_APP_KEY;

export const useTubeStatus = () => {
	const [lines, setLines] = useState<Line[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<Error | null>(null);

	useEffect(() => {
		const fetchStatus = async () => {
			try {
				const res = await fetch(
					`${API_URL}/Line/Mode/tube/Status?app_id=${APP_ID}&app_key=${APP_KEY}`
				);
				if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
				const data = await res.json();
				setLines(data);
			} catch (err) {
				setError(err as Error);
				console.error('Failed to fetch tube status:', err);
			} finally {
				setIsLoading(false);
			}
		};

		fetchStatus();
	}, []);

	return { lines, isLoading, error };
};
