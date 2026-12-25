import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { springProgress } from '../motion/springs';

export default function ScrollProgress() {
	const reduce = useReducedMotion();
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, springProgress);

	if (reduce) return null;

	return (
		<motion.div
			className="scroll-progress"
			style={{ scaleX, transformOrigin: '0% 50%' }}
			aria-hidden
		/>
	);
}
