import { animate, motion, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';

function formatCount(value: number, decimals: number) {
	if (decimals > 0) return value.toFixed(decimals);
	return Math.round(value).toLocaleString('en-US');
}

export function parseMetric(stat: string) {
	const suffix = stat.match(/[^\d.,]+$/)?.[0] ?? '';
	const numeric = stat.replace(/[^\d.]/g, '');
	const decimals = numeric.includes('.')
		? (numeric.split('.')[1]?.length ?? 0)
		: 0;
	return { target: Number(numeric), decimals, suffix };
}

type CountUpProps = {
	stat: string;
	className?: string;
};

export default function CountUp({ stat, className }: CountUpProps) {
	const { target, decimals, suffix } = parseMetric(stat);
	const reduce = useReducedMotion();
	const played = useRef(false);
	const finalText = `${formatCount(target, decimals)}${suffix}`;
	const [text, setText] = useState(
		reduce ? finalText : `${formatCount(0, decimals)}${suffix}`,
	);

	return (
		<motion.span
			className={className}
			viewport={{ once: true, amount: 0.55 }}
			onViewportEnter={() => {
				if (reduce || played.current) return;
				played.current = true;
				animate(0, target, {
					duration: 1.15,
					ease: [0.16, 1, 0.3, 1],
					onUpdate: (value) => {
						setText(`${formatCount(value, decimals)}${suffix}`);
					},
				});
			}}
		>
			{text}
		</motion.span>
	);
}
