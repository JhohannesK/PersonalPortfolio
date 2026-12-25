import { motion, useReducedMotion } from 'motion/react';
import { springSnappy } from './springs';

type KineticWordsProps = {
	text: string;
	className?: string;
	delay?: number;
	ready: boolean;
	stagger?: number;
};

export default function KineticWords({
	text,
	className,
	delay = 0,
	ready,
	stagger = 0.055,
}: KineticWordsProps) {
	const reduce = useReducedMotion();
	const words = text.split(/\s+/).filter(Boolean);

	if (reduce) {
		return <span className={className}>{text}</span>;
	}

	return (
		<span className={className}>
			{words.map((word, index) => (
				<span key={`${word}-${index}`}>
					<span className="kinetic-mask">
						<motion.span
							className="kinetic-word"
							initial={{ y: '110%' }}
							animate={ready ? { y: '0%' } : { y: '110%' }}
							transition={{
								...springSnappy,
								delay: delay + index * stagger,
							}}
						>
							{word}
						</motion.span>
					</span>
					{index < words.length - 1 ? ' ' : null}
				</span>
			))}
		</span>
	);
}
