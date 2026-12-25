import {
	motion,
	useReducedMotion,
	useScroll,
	useTransform,
	type MotionValue,
} from 'motion/react';
import { useRef } from 'react';
import {
	ABOUT_INTRO_ACCENT,
	ABOUT_INTRO_FULL,
} from '../../data/content/aboutStatement';
import { useTheme } from '../../util/theme';

type WordToken = { text: string; accent: boolean };

function tokenize(full: string, accentPhrase: string): WordToken[] {
	const accentStart = full.indexOf(accentPhrase);
	const accentEnd =
		accentStart >= 0 ? accentStart + accentPhrase.length : -1;
	const raw = full.match(/\S+/g) ?? [];
	let searchFrom = 0;
	return raw.map((text) => {
		const start = full.indexOf(text, searchFrom);
		searchFrom = start + text.length;
		const accent =
			accentStart >= 0 &&
			start >= accentStart &&
			start + text.length <= accentEnd;
		return { text, accent };
	});
}

const WORDS = tokenize(ABOUT_INTRO_FULL, ABOUT_INTRO_ACCENT);

function ScrubWord({
	word,
	accent,
	index,
	total,
	progress,
	reduce,
}: {
	word: string;
	accent: boolean;
	index: number;
	total: number;
	progress: MotionValue<number>;
	reduce: boolean;
}) {
	const { theme } = useTheme();
	const floor = accent ? 0.38 : theme === 'dark' ? 0.25 : 0.28;
	const start = (index / total) * 0.72;
	const end = start + 0.28;
	const floorRef = useRef(floor);
	floorRef.current = floor;

	const opacity = useTransform(progress, (value) => {
		const base = floorRef.current;
		if (value <= start) return base;
		if (value >= end) return 1;
		const t = (value - start) / (end - start);
		return base + (1 - base) * t;
	});

	return (
		<motion.span
			className={
				accent
					? 'about-lead-word about-lead-word--accent'
					: 'about-lead-word'
			}
			style={{ opacity: reduce ? 1 : opacity }}
		>
			{word}{' '}
		</motion.span>
	);
}

export default function AboutHeadlineScrub() {
	const ref = useRef<HTMLParagraphElement>(null);
	const reduce = Boolean(useReducedMotion());
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ['start 0.85', 'center 0.48'],
	});

	return (
		<p ref={ref} className="about-lead">
			{WORDS.map((word, index) => (
				<ScrubWord
					key={`${word.text}-${index}`}
					word={word.text}
					accent={word.accent}
					index={index}
					total={WORDS.length}
					progress={scrollYProgress}
					reduce={reduce}
				/>
			))}
		</p>
	);
}
