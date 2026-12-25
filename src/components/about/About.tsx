import { useRef } from 'react';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import AboutScrollReveal from './AboutScrollReveal';

const About = () => {
	const aboutRef = useRef<HTMLElement>(null);
	const [revealed] = useSectionReveal(aboutRef);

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
