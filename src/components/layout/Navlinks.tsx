import { useContext, useEffect, useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-scroll';
import { nav } from '../../data/content/navlinks';
import { appContext } from '../../util/Context';

const SECTION_IDS = ['hero', 'about', 'projects', 'stack', 'contact'];
const SECTION_LABEL_FOR: Record<string, string> = {
	stack: 'projects',
};

const Navigation = () => {
	const { iconState, setIconState } = useContext(appContext);
	const [activeIndex, setActiveIndex] = useState<number | null>(0);
	const reduce = useReducedMotion();

	function toggleActive(index: number) {
		setIconState({ ...iconState, activeObject: index });
		setActiveIndex(index);
	}

	useEffect(() => {
		const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
			(el): el is HTMLElement => el !== null,
		);

		const observer = new IntersectionObserver(
			(entries) => {
				const best = entries.reduce((prev, entry) => {
					if (!prev) return entry;
					return entry.intersectionRatio >= prev.intersectionRatio
						? entry
						: prev;
				});
				if (!best) return;

				const targetId = SECTION_LABEL_FOR[best.target.id] ?? best.target.id;
				const index = nav.findIndex((item) => item.to === targetId);
				if (index >= 0 && index !== activeIndex) {
					setActiveIndex(index);
					toggleActive(index);
				}
			},
			{ threshold: 0, rootMargin: '-45% 0px -45% 0px' },
		);

		elements.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, [activeIndex]);

	const isActive = (index: number) =>
		iconState.objects[index].id === iconState.activeObject;

	return (
		<nav className="site-nav" aria-label="Primary">
			<LayoutGroup>
				<div className="site-nav-list">
					{nav.map((item, index) => {
						const active = isActive(index);

						return (
							<Link
								key={item.to}
								activeClass="active"
								to={item.to}
								href={`#${item.to}`}
								spy={true}
								smooth={true}
								offset={item.offset}
								duration={700}
								aria-label={item.name}
								aria-current={active ? 'page' : undefined}
								className={`nav-hit${active ? ' nav-hit--active' : ''}`}
								onClick={() => toggleActive(index)}
							>
								{active ? (
									<motion.span
										layoutId={reduce ? undefined : 'nav-active-pill'}
										className="nav-hit-pill"
										transition={
											reduce
												? { duration: 0 }
												: { type: 'spring', stiffness: 420, damping: 34 }
										}
										aria-hidden
									/>
								) : null}
								{item.icon}
								<span className="nav-label">{item.name}</span>
							</Link>
						);
					})}
				</div>
			</LayoutGroup>
		</nav>
	);
};

export default Navigation;
