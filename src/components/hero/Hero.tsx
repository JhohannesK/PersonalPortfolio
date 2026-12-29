import { useEffect, useRef, useState, type TransitionEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { usePageIntroEntered } from '../layout/PageIntro';
import KineticWords from '../motion/KineticWords';
import { springSoft } from '../motion/springs';
import HeroPortrait from './HeroPortrait';
import MagneticCta from './MagneticCta';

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
	const introEntered = usePageIntroEntered();
	const reduce = useReducedMotion();
	const ready = Boolean(introEntered || reduce);

	const [greetingIndex, setGreetingIndex] = useState(0);
	const [greetingVisible, setGreetingVisible] = useState(true);
	const pendingGreetingSwap = useRef(false);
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
		if (!greetingMotion || !introEntered) {
			pendingGreetingSwap.current = false;
			setGreetingIndex(0);
			setGreetingVisible(true);
			return;
		}

		let interval: number | undefined;
		let fadeTimer: number | undefined;

		const stop = () => {
			if (interval !== undefined) {
				window.clearInterval(interval);
				interval = undefined;
			}
			if (fadeTimer !== undefined) {
				window.clearTimeout(fadeTimer);
				fadeTimer = undefined;
			}
		};

		const finishSwap = () => {
			if (!pendingGreetingSwap.current) {
				return;
			}
			pendingGreetingSwap.current = false;
			if (fadeTimer !== undefined) {
				window.clearTimeout(fadeTimer);
				fadeTimer = undefined;
			}
			setGreetingIndex((index) => (index + 1) % greetings.length);
			setGreetingVisible(true);
		};

		const start = () => {
			stop();
			interval = window.setInterval(() => {
				pendingGreetingSwap.current = true;
				setGreetingVisible(false);
				fadeTimer = window.setTimeout(finishSwap, 220);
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
			pendingGreetingSwap.current = false;
			stop();
			document.removeEventListener('visibilitychange', handleVisibility);
		};
	}, [greetingMotion, introEntered]);

	const handleGreetingTransitionEnd = (
		event: TransitionEvent<HTMLSpanElement>,
	) => {
		if (event.propertyName !== 'opacity' || greetingVisible) {
			return;
		}
		if (!pendingGreetingSwap.current) {
			return;
		}
		pendingGreetingSwap.current = false;
		setGreetingIndex((index) => (index + 1) % greetings.length);
		setGreetingVisible(true);
	};

	return (
		<div
			id="hero"
			className="hero-section flex flex-col items-center px-5 pt-16 pb-[calc(5.5rem+env(safe-area-inset-bottom))] sm:px-10 md:flex-row md:items-center md:justify-center md:gap-x-40 md:px-12 md:pt-[16rem] md:pb-[16rem]"
		>
			<div className="hero-wash" aria-hidden />
			<HeroPortrait ready={ready} />
			<div className="hero-copy flex flex-col items-center justify-center gap-y-3 pt-8 text-center sm:pt-5">
				<div className="hero-copy-scrim" aria-hidden />
				<motion.p
					className="hero-greeting"
					initial={reduce ? false : { opacity: 0, y: 18 }}
					animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
					transition={{ ...springSoft, delay: 0.16 }}
				>
					<span className="sr-only">Hello, I'm</span>
					<span className="hero-greeting-sizer" aria-hidden="true">
						Hello 👋, I'm
					</span>
					<span className="hero-greeting-stack" aria-hidden="true">
						{greetingMotion ? (
							<span
								lang={greetings[greetingIndex].lang}
								data-state={greetingVisible ? 'active' : 'idle'}
								className="hero-greeting-line"
								onTransitionEnd={handleGreetingTransitionEnd}
							>
								{greetings[greetingIndex].word} 👋, I'm
							</span>
						) : (
							<span
								lang="en"
								data-state="active"
								className="hero-greeting-line"
							>
								Hello 👋, I'm
							</span>
						)}
					</span>
				</motion.p>
				<h1>
					<KineticWords
						text="Domeh John Kelvin"
						className="hero-name font-bold"
						ready={ready}
						delay={0.22}
						stagger={0.08}
					/>
				</h1>
				<motion.p
					className="hero-tagline"
					initial={reduce ? false : { opacity: 0, y: 16 }}
					animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
					transition={{ ...springSoft, delay: 0.48 }}
				>
					Full-stack software engineer in Accra. ASP.NET Core, React, React
					Native, Postgres.
				</motion.p>
				<motion.p
					className="hero-proof"
					initial={reduce ? false : { opacity: 0, y: 16 }}
					animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
					transition={{ ...springSoft, delay: 0.54 }}
				>
					Building enterprise ticketing used by 5,000+ staff at a major
					telecom enterprise.
				</motion.p>
				<motion.div
					className="hero-cta-row flex items-center justify-center pt-5"
					initial={reduce ? false : { opacity: 0, y: 18 }}
					animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
					transition={{ ...springSoft, delay: 0.58 }}
				>
					<MagneticCta />
				</motion.div>
			</div>
		</div>
	);
};

export default Hero;
