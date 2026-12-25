import { useEffect, useState, type RefObject } from 'react';

/**
 * Reveals a section once any pixel of `ref` intersects the viewport.
 *
 * Do not use a ratio threshold on tall sections. `threshold: 0.15` means
 * "15% of the whole target", and a short mobile viewport can never reach
 * that on a long catalogue, so intro copy stays at opacity 0 forever.
 */
export function useSectionReveal<T extends HTMLElement>(
	ref: RefObject<T | null>,
) {
	const [revealed, setRevealed] = useState(false);

	useEffect(() => {
		if (revealed) return;

		const reduce = window.matchMedia(
			'(prefers-reduced-motion: reduce)',
		).matches;
		if (reduce) {
			setRevealed(true);
			return;
		}

		const node = ref.current;
		if (!node) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				setRevealed(true);
				observer.disconnect();
			},
			{ threshold: 0, rootMargin: '0px 0px -12% 0px' },
		);

		observer.observe(node);
		return () => observer.disconnect();
	}, [ref, revealed]);

	return [revealed, () => setRevealed(true)] as const;
}
