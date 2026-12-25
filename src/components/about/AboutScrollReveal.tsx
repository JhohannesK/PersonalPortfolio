import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-scroll';
import {
	ABOUT_AVAILABILITY,
	ABOUT_INTRO_ACCENT,
	ABOUT_INTRO_FULL,
	ABOUT_PROOF,
	ABOUT_WORKFLOW,
	ACS_CASE,
} from '../../data/content/aboutStatement';
import CountUp from '../motion/CountUp';
import KineticWords from '../motion/KineticWords';
import { springSnappy, springSoft } from '../motion/springs';
import TiltCard from '../motion/TiltCard';

type AboutScrollRevealProps = {
	ready: boolean;
};

function AboutStatement({ ready }: { ready: boolean }) {
	const reduce = useReducedMotion();
	const accentAt = ABOUT_INTRO_FULL.indexOf(ABOUT_INTRO_ACCENT);
	const before = ABOUT_INTRO_FULL.slice(0, accentAt).trimEnd();
	const after = ABOUT_INTRO_FULL.slice(
		accentAt + ABOUT_INTRO_ACCENT.length,
	).trimStart();
	const beforeWords = before.split(/\s+/).filter(Boolean);
	const accentWords = ABOUT_INTRO_ACCENT.split(/\s+/).filter(Boolean);
	const afterWords = after.split(/\s+/).filter(Boolean);

	if (reduce) {
		return (
			<p className="about-lead">
				{before}{' '}
				<span className="about-lead-accent">{ABOUT_INTRO_ACCENT}</span>{' '}
				{after}
			</p>
		);
	}

	let delayIndex = 0;

	function wordSpan(word: string, className?: string) {
		const delay = 0.08 + delayIndex * 0.028;
		delayIndex += 1;
		return (
			<span key={`${word}-${delayIndex}`}>
				<span className="kinetic-mask">
					<motion.span
						className={`kinetic-word${className ? ` ${className}` : ''}`}
						initial={{ y: '110%' }}
						animate={ready ? { y: '0%' } : { y: '110%' }}
						transition={{ ...springSnappy, delay }}
					>
						{word}
					</motion.span>
				</span>{' '}
			</span>
		);
	}

	return (
		<p className="about-lead">
			{beforeWords.map((word) => wordSpan(word))}
			<span className="about-lead-accent">
				{accentWords.map((word) => wordSpan(word, 'about-lead-accent-text'))}
				<motion.span
					className="about-lead-sweep"
					aria-hidden
					initial={{ scaleX: 0 }}
					animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
					transition={{
						duration: 0.55,
						ease: [0.16, 1, 0.3, 1],
						delay: 0.42,
					}}
				/>
			</span>
			{afterWords.map((word) => wordSpan(word))}
		</p>
	);
}

const ACS_PILLS = [...ACS_CASE.architecture.nodes, ACS_CASE.architecture.auth];

export default function AboutScrollReveal({ ready }: AboutScrollRevealProps) {
	const reduce = useReducedMotion();

	return (
		<div className="about-body">
			<KineticWords
				text="About me"
				className="about-kicker"
				ready={ready}
				delay={0}
				stagger={0.04}
			/>
			<AboutStatement ready={ready} />

			<ul className="about-proof">
				{ABOUT_PROOF.map((item, index) => (
					<li key={item.stat} className="about-proof-item">
						{index > 0 ? (
							<motion.span
								className="about-proof-rule"
								aria-hidden
								initial={reduce ? false : { scaleX: 0, scaleY: 0 }}
								animate={
									ready || reduce
										? { scaleX: 1, scaleY: 1 }
										: { scaleX: 0, scaleY: 0 }
								}
								transition={{
									duration: 0.55,
									ease: [0.16, 1, 0.3, 1],
									delay: 0.12 + index * 0.08,
								}}
							/>
						) : null}
						<p className="about-proof-stat">
							<CountUp stat={item.stat} />
							<motion.span
								className="about-proof-label"
								initial={reduce ? false : { opacity: 0, y: 8 }}
								animate={
									ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
								}
								transition={{ ...springSoft, delay: 0.18 + index * 0.08 }}
							>
								{' '}
								{item.label}
							</motion.span>
						</p>
						<motion.p
							className="about-proof-detail"
							initial={reduce ? false : { opacity: 0, y: 10 }}
							animate={
								ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
							}
							transition={{ ...springSoft, delay: 0.26 + index * 0.08 }}
						>
							{item.detail}
						</motion.p>
					</li>
				))}
			</ul>

			<div className="about-workflow">
				{ABOUT_WORKFLOW.map((row, index) => (
					<motion.p
						key={row.label}
						className="about-workflow-row"
						initial={reduce ? false : { opacity: 0, y: 12 }}
						animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
						transition={{ ...springSoft, delay: 0.2 + index * 0.07 }}
					>
						<span className="about-workflow-label">{row.label}</span>
						<span className="about-workflow-value">{row.value}</span>
					</motion.p>
				))}
			</div>

			<motion.article
				className="about-case"
				initial={
					reduce ? false : { opacity: 0, y: 36, scale: 0.97, rotateX: 8 }
				}
				animate={
					ready
						? { opacity: 1, y: 0, scale: 1, rotateX: 0 }
						: { opacity: 0, y: 36, scale: 0.97, rotateX: 8 }
				}
				transition={{ ...springSoft, delay: 0.18 }}
				style={{ transformPerspective: 1000 }}
			>
				<TiltCard>
					<p className="about-case-kicker">{ACS_CASE.kicker}</p>
					<div className="about-case-head">
						<h3 className="about-case-title">{ACS_CASE.title}</h3>
						<p className="about-case-kind">{ACS_CASE.kind}</p>
					</div>

					<dl className="about-case-grid">
						<div>
							<dt>{ACS_CASE.problem.label}</dt>
							<dd>{ACS_CASE.problem.body}</dd>
						</div>
						<div>
							<dt>{ACS_CASE.architecture.label}</dt>
							<dd>{ACS_CASE.architecture.body}</dd>
						</div>
						<div>
							<dt>{ACS_CASE.role.label}</dt>
							<dd>{ACS_CASE.role.body}</dd>
						</div>
						<div>
							<dt>{ACS_CASE.impact.label}</dt>
							<dd>{ACS_CASE.impact.body}</dd>
						</div>
					</dl>

					<div className="about-case-arch" aria-hidden="true">
						{ACS_PILLS.map((pill, index) => (
							<motion.span
								key={pill}
								className="about-case-arch-node"
								initial={reduce ? false : { opacity: 0, y: 12, scale: 0.82 }}
								animate={
									ready
										? { opacity: 1, y: 0, scale: 1 }
										: { opacity: 0, y: 12, scale: 0.82 }
								}
								whileHover={reduce ? undefined : { scale: 1.08, y: -2 }}
								transition={{
									...springSnappy,
									delay: 0.28 + index * 0.07,
								}}
							>
								{pill}
							</motion.span>
						))}
					</div>
				</TiltCard>
			</motion.article>

			<motion.p
				className="about-availability"
				initial={reduce ? false : { opacity: 0, y: 10 }}
				animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
				transition={{ ...springSoft, delay: 0.32 }}
			>
				{ABOUT_AVAILABILITY}{' '}
				<Link
					to="projects"
					href="#projects"
					smooth
					duration={500}
					offset={-20}
					className="about-availability-link"
				>
					Selected work
				</Link>
				<span aria-hidden="true"> · </span>
				<Link
					to="contact"
					href="#contact"
					smooth
					duration={500}
					offset={-20}
					className="about-availability-link"
				>
					Contact
				</Link>
			</motion.p>
		</div>
	);
}
