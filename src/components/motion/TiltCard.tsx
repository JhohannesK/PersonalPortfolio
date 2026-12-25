import {
	motion,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
} from 'motion/react';
import type { ReactNode } from 'react';
import { springTilt } from './springs';

function canTilt() {
	return (
		typeof window !== 'undefined' &&
		window.matchMedia('(hover: hover) and (pointer: fine)').matches
	);
}

type TiltCardProps = {
	children: ReactNode;
	className?: string;
	maxTilt?: number;
};

export default function TiltCard({
	children,
	className,
	maxTilt = 7,
}: TiltCardProps) {
	const reduce = useReducedMotion();
	const x = useMotionValue(0);
	const y = useMotionValue(0);
	const springX = useSpring(x, springTilt);
	const springY = useSpring(y, springTilt);
	const rotateX = useTransform(springY, [-0.5, 0.5], [maxTilt, -maxTilt]);
	const rotateY = useTransform(springX, [-0.5, 0.5], [-maxTilt, maxTilt]);

	return (
		<motion.div
			className={className}
			style={
				reduce
					? undefined
					: { rotateX, rotateY, transformStyle: 'preserve-3d' }
			}
			whileHover={reduce ? undefined : { y: -6, scale: 1.015 }}
			transition={{ type: 'spring', stiffness: 320, damping: 22 }}
			onPointerMove={(event) => {
				if (reduce || !canTilt()) return;
				const rect = event.currentTarget.getBoundingClientRect();
				x.set((event.clientX - rect.left) / rect.width - 0.5);
				y.set((event.clientY - rect.top) / rect.height - 0.5);
			}}
			onPointerLeave={() => {
				x.set(0);
				y.set(0);
			}}
		>
			{children}
		</motion.div>
	);
}
