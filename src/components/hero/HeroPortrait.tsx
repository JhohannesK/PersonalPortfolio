import {
	motion,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
} from 'motion/react';
import peep from '../../assets/images/Open Peeps Flat Assets/Flat Assets/Templates/Bust/peep-8.svg';
import { springLush, springTilt } from '../motion/springs';

function canTilt() {
	return (
		typeof window !== 'undefined' &&
		window.matchMedia('(hover: hover) and (pointer: fine)').matches
	);
}

type HeroPortraitProps = {
	ready: boolean;
};

export default function HeroPortrait({ ready }: HeroPortraitProps) {
	const reduce = useReducedMotion();
	const x = useMotionValue(0);
	const y = useMotionValue(0);
	const springX = useSpring(x, springTilt);
	const springY = useSpring(y, springTilt);
	const rotateX = useTransform(springY, [-0.5, 0.5], [12, -12]);
	const rotateY = useTransform(springX, [-0.5, 0.5], [-16, 16]);
	const backX = useTransform(springX, [-0.5, 0.5], [18, -18]);
	const backY = useTransform(springY, [-0.5, 0.5], [14, -14]);
	const frontX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
	const frontY = useTransform(springY, [-0.5, 0.5], [-8, 8]);
	const sheenX = useTransform(springX, [-0.5, 0.5], ['12%', '88%']);
	const sheenY = useTransform(springY, [-0.5, 0.5], ['18%', '82%']);
	const tilt = !reduce && canTilt();

	return (
		<motion.div
			className="hero-portrait max-w-[30rem] md:w-96"
			initial={
				reduce
					? false
					: { opacity: 0, y: 80, scale: 0.72, rotate: -18 }
			}
			animate={
				ready || reduce
					? { opacity: 1, y: 0, scale: 1, rotate: 0 }
					: { opacity: 0, y: 80, scale: 0.72, rotate: -18 }
			}
			transition={{ ...springLush, delay: 0.06 }}
		>
			<motion.div
				className="hero-portrait-scene"
				style={{
					transformStyle: 'preserve-3d',
					...(tilt ? { rotateX, rotateY } : {}),
				}}
				onPointerMove={(event) => {
					if (!tilt) return;
					const rect = event.currentTarget.getBoundingClientRect();
					x.set((event.clientX - rect.left) / rect.width - 0.5);
					y.set((event.clientY - rect.top) / rect.height - 0.5);
				}}
				onPointerLeave={() => {
					x.set(0);
					y.set(0);
				}}
			>
				<motion.div
					className="hero-portrait-back"
					aria-hidden
					style={tilt ? { x: backX, y: backY, z: -42 } : undefined}
				/>
				<motion.div
					className="hero-portrait-card w-full bg-yellow-300"
					style={
						tilt ? { x: frontX, y: frontY, z: 46, rotate: 8 } : undefined
					}
				>
					<img
						src={peep}
						alt="Illustrated portrait of Kelvin"
						className="h-56 w-full object-contain sm:h-80"
					/>
					<motion.span
						className="hero-portrait-sheen"
						aria-hidden
						style={
							reduce ? undefined : { left: sheenX, top: sheenY }
						}
					/>
				</motion.div>
			</motion.div>
		</motion.div>
	);
}
