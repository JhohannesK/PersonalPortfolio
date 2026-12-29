import {
	createContext,
	useContext,
	useEffect,
	useState,
} from 'react';
import { Wordmark } from './Wordmark';

const INTRO_SEEN_KEY = 'portfolio-intro-seen';
const INTRO_MS = 600;

const PageIntroEnteredContext = createContext(true);

export function usePageIntroEntered() {
	return useContext(PageIntroEnteredContext);
}

function prefersReducedMotion() {
	return (
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	);
}

function isDirectInnerVisit() {
	if (typeof window === 'undefined') return false;
	const path = window.location.pathname;
	return path === '/experience' || path === '/writing';
}

function hasSeenIntro() {
	try {
		return sessionStorage.getItem(INTRO_SEEN_KEY) === '1';
	} catch {
		return false;
	}
}

function markIntroSeen() {
	try {
		sessionStorage.setItem(INTRO_SEEN_KEY, '1');
	} catch {
		/* private mode */
	}
}

function shouldSkipIntro() {
	return prefersReducedMotion() || isDirectInnerVisit() || hasSeenIntro();
}

export default function PageIntro({ children }: { children: React.ReactNode }) {
	const [skip] = useState(shouldSkipIntro);
	const [visible, setVisible] = useState(!skip);
	const [exiting, setExiting] = useState(false);

	useEffect(() => {
		if (skip) {
			markIntroSeen();
			return;
		}

		markIntroSeen();
		const fadeAt = window.setTimeout(() => setExiting(true), INTRO_MS);
		const hideAt = window.setTimeout(() => setVisible(false), INTRO_MS + 220);
		return () => {
			window.clearTimeout(fadeAt);
			window.clearTimeout(hideAt);
		};
	}, [skip]);

	return (
		<PageIntroEnteredContext.Provider value={true}>
			<div
				className={`page-intro-stage${visible && !exiting ? ' page-intro-stage--behind' : ''}${exiting || !visible ? ' page-intro-stage--in' : ''}`}
			>
				{children}
			</div>

			{visible ? (
				<div
					className={`page-intro-overlay page-intro-overlay--auto${exiting ? ' page-intro-overlay--exit' : ''}`}
					aria-hidden="true"
				>
					<div className="page-intro-auto-inner">
						<p className="site-wordmark-wrap site-wordmark-wrap--splash">
							<Wordmark />
						</p>
					</div>
				</div>
			) : null}
		</PageIntroEnteredContext.Provider>
	);
}
