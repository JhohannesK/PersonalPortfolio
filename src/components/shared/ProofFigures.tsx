import type { ProofFigure } from '../../data/content/figures';
import CountUp from '../motion/CountUp';

type ProofFiguresProps = {
	figures: ProofFigure[];
	className?: string;
};

export default function ProofFigures({
	figures,
	className = '',
}: ProofFiguresProps) {
	return (
		<ul className={`proof-figures ${className}`.trim()}>
			{figures.map((figure) => (
				<li key={`${figure.value}-${figure.unit}`} className="proof-figure">
					<p className="proof-figure-stat">
						<CountUp stat={figure.value} />
						<span className="proof-figure-unit"> {figure.unit}</span>
					</p>
					<p className="proof-figure-detail">{figure.detail}</p>
				</li>
			))}
		</ul>
	);
}
