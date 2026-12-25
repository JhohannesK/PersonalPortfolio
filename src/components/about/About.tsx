import { useEffect, useRef, useState } from 'react';
import AboutScrollReveal from './AboutScrollReveal';

const About = () => {
	const aboutRef = useRef<HTMLElement>(null);
	const [revealed, setRevealed] = useState(false);

	useEffect(() => {
		const reduce =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduce) {
			setRevealed(true);
			return;
		}

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setRevealed(true);
					observer.disconnect();
				}
			},
			{ threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
		);

		const node = aboutRef.current;
		if (node) observer.observe(node);
		return () => observer.disconnect();
	}, []);

	return (
		<section
			ref={aboutRef}
			id="about"
			className={`about-section relative px-5 pb-16 pt-8 md:pb-28 md:pt-12${
				revealed ? ' about-section--visible' : ''
			}`}
		>
			<div className="relative z-10 mx-auto max-w-5xl">
				<AboutScrollReveal ready={revealed} />
			</div>
		</section>
	);
};

export default About;
