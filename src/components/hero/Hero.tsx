import { useEffect, useRef, useState } from 'react';
import peep from '../../assets/images/Open Peeps Flat Assets/Flat Assets/Templates/Bust/peep-8.svg';
import { Link } from 'react-scroll';
import { IconNameType } from '../shared/@types';
import { Button } from '../ui/button';
import { EncryptedText } from '../ui/encrypted-text';
import { usePageIntroEntered } from '../layout/PageIntro';

const greetings = [
	{ word: 'Hello', lang: 'en' },
	{ word: 'Bonjour', lang: 'fr' },
	{ word: 'Hola', lang: 'es' },
	{ word: 'Oobakɛ', lang: 'ga' },
	{ word: 'Olá', lang: 'pt' },
	{ word: 'Ciao', lang: 'it' },
	{ word: 'Hallo', lang: 'de' },
	{ word: 'Merhaba', lang: 'tr' },
	{ word: 'Habari', lang: 'sw' },
	{ word: 'Sawubona', lang: 'zu' },
	{ word: 'Akwaaba', lang: 'twi' },
	{ word: 'こんにちは', lang: 'ja' },
	{ word: '안녕하세요', lang: 'ko' },
	{ word: '你好', lang: 'zh' },
	{ word: 'नमस्ते', lang: 'hi' },
	{ word: 'Привет', lang: 'ru' },
	{ word: 'Mo-hee', lang: 'dangbe' },
	{ word: 'Alekee', lang: 'ewe' },
];

const GREETING_INTERVAL_MS = 2600;

const Hero = () => {
	const heroRef = useRef<HTMLDivElement>(null);

	const introEntered = usePageIntroEntered();

	const [isIntersecting, setIsIntersecting] = useState<IconNameType>({
		iconIndex: null,
		isIntersecting: false,
	});

	const [greetingIndex, setGreetingIndex] = useState(0);
	const [greetingMotion, setGreetingMotion] = useState(
		() =>
			typeof window === 'undefined' ||
			!window.matchMedia('(prefers-reduced-motion: reduce)').matches,
	);

	useEffect(() => {
		const query = window.matchMedia('(prefers-reduced-motion: reduce)');
		const syncPreference = () => setGreetingMotion(!query.matches);

		query.addEventListener('change', syncPreference);
		return () => query.removeEventListener('change', syncPreference);
	}, []);

	useEffect(() => {
		if (!greetingMotion) {
			setGreetingIndex(0);
			return;
		}

		let interval: number | undefined;

		const stop = () => {
			if (interval !== undefined) {
				window.clearInterval(interval);
				interval = undefined;
			}
		};

		const start = () => {
			stop();
			interval = window.setInterval(() => {
				setGreetingIndex((index) => (index + 1) % greetings.length);
			}, GREETING_INTERVAL_MS);
		};

		const handleVisibility = () => {
			if (document.hidden) {
				stop();
			} else {
				start();
			}
		};

		if (!document.hidden) {
			start();
		}
		document.addEventListener('visibilitychange', handleVisibility);

		return () => {
			stop();
			document.removeEventListener('visibilitychange', handleVisibility);
		};
	}, [greetingMotion]);

	return (
		<div
			id="hero"
			ref={heroRef}
			className="hero-section flex flex-col items-center px-5 pt-16 pb-[calc(5.5rem+env(safe-area-inset-bottom))] sm:px-10 md:flex-row md:items-center md:justify-center md:px-12 md:pt-[16rem] md:pb-[16rem] md:gap-x-40"
		>
			<div className="hero-portrait max-w-[30rem] md:w-96 bg-gradient-to-tr from-yellow-300 to-gray-700 border border-red-300/10">
				<div className="hero-portrait-card w-full bg-yellow-300">
					<img
						src={peep}
						alt="Illustrated portrait of Kelvin"
						className="h-56 sm:h-80 w-full object-contain"
					/>
				</div>
			</div>
			<div className="hero-copy flex flex-col items-center justify-center text-center gap-y-3 pt-8 sm:pt-5">
				<p className="hero-greeting">
					<span className="sr-only">Hello, I'm</span>
					<span
						className="hero-greeting-sizer"
						aria-hidden="true"
					>
						Hello 👋, I'm
					</span>
					<span
						className="hero-greeting-stack"
						aria-hidden="true"
					>
						{greetings.map((greeting, index) => (
							<span
								key={greeting.lang}
								lang={greeting.lang}
								data-state={index === greetingIndex ? 'active' : 'idle'}
								className="hero-greeting-line"
							>
								{greeting.word} 👋, I'm
							</span>
						))}
					</span>
				</p>
				<EncryptedText
					key={introEntered ? 'entered' : 'intro'}
					text="Domeh John Kelvin"
					className="hero-name font-bold"
					encryptedClassName="hero-name-encrypted"
					revealedClassName="hero-name-revealed"
					revealDelayMs={50}
					stableLayout
				/>
				<p className="hero-tagline">
					Passionately Curious Software Engineer
				</p>
				<div className="hero-cta-row flex items-center justify-center pt-5">
					<Link
						activeClass="active"
						to={'contact'}
						spy={true}
						smooth={true}
						offset={50}
						duration={400}
						className="inline-flex"
					>
						<Button className="hero-cta min-h-11 rounded-[1rem] px-8">
							Let's Talk
						</Button>
					</Link>
				</div>
			</div>
		</div>
	);
};

export default Hero;
