import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { Button } from '../ui/button';
import { springMagnet } from '../motion/springs';
import AppLink from '../shared/AppLink';

const MAGNET_RANGE = 16;

export default function MagneticCta() {
	const reduce = useReducedMotion();
	const x = useMotionValue(0);
	const y = useMotionValue(0);
	const springX = useSpring(x, springMagnet);
	const springY = useSpring(y, springMagnet);

	return (
		<AppLink href="/experience" className="hero-cta-magnet inline-flex">
			<motion.div
				style={reduce ? undefined : { x: springX, y: springY }}
				whileTap={reduce ? undefined : { scale: 0.96 }}
				onPointerMove={(event) => {
					if (reduce) return;
					const rect = event.currentTarget.getBoundingClientRect();
					const dx = event.clientX - (rect.left + rect.width / 2);
					const dy = event.clientY - (rect.top + rect.height / 2);
					x.set(Math.max(-MAGNET_RANGE, Math.min(MAGNET_RANGE, dx * 0.32)));
					y.set(Math.max(-MAGNET_RANGE, Math.min(MAGNET_RANGE, dy * 0.32)));
				}}
				onPointerLeave={() => {
					x.set(0);
					y.set(0);
				}}
			>
				<Button className="hero-cta min-h-11 rounded-[1rem] px-8">
					View experience
				</Button>
			</motion.div>
		</AppLink>
	);
}
