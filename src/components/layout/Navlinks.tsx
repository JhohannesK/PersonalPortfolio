import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-scroll';
import { nav } from '../../data/content/navlinks';
import { navigate, usePathname } from '../../lib/router';

const SECTION_IDS = ['hero', 'about', 'projects', 'stack', 'contact'];
const SECTION_LABEL_FOR: Record<string, string> = {
	stack: 'projects',
};

const Navigation = () => {
	const pathname = usePathname();
	const onHome = pathname === '/';
	const [activeIndex, setActiveIndex] = useState(0);
	const [pill, setPill] = useState({ x: 0, w: 0 });
	const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
	const listRef = useRef<HTMLDivElement>(null);
	const reduce =
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	useLayoutEffect(() => {
		if (activeIndex < 0) {
			setPill({ x: 0, w: 0 });
			return;
		}

		const node = itemRefs.current[activeIndex];
		const list = listRef.current;
		if (!node || !list) return;

		const update = () => {
			setPill({
				x: node.offsetLeft,
				w: node.offsetWidth,
			});
		};

		update();
		const observer = new ResizeObserver(update);
		observer.observe(list);
		observer.observe(node);
		return () => observer.disconnect();
	}, [activeIndex, pathname]);

	useLayoutEffect(() => {
		if (!onHome) {
			setActiveIndex(-1);
			return;
		}

		setActiveIndex(0);

		const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
			(el): el is HTMLElement => el !== null,
		);

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries.filter((entry) => entry.isIntersecting);
				if (visible.length === 0) return;

				const best = visible.reduce((prev, entry) =>
					entry.intersectionRatio >= prev.intersectionRatio ? entry : prev,
				);

				const targetId = SECTION_LABEL_FOR[best.target.id] ?? best.target.id;
				const index = nav.findIndex((item) => item.to === targetId);
				if (index >= 0) {
					setActiveIndex(index);
				}
			},
			{ threshold: 0, rootMargin: '-45% 0px -45% 0px' },
		);

		elements.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, [onHome]);

	return (
		<nav className="site-nav" aria-label="Primary">
			<div className="site-nav-list" ref={listRef}>
				<span
					className="nav-hit-pill"
					aria-hidden
					style={{
						width: pill.w,
						transform: `translateX(${pill.x}px)`,
						opacity: activeIndex >= 0 && pill.w > 0 ? 1 : 0,
					}}
				/>
				{nav.map((item, index) => {
					const active = onHome && index === activeIndex;
					const className = `nav-hit${active ? ' nav-hit--active' : ''}`;

					return (
						<div
							key={item.to}
							className="nav-hit-wrap"
							ref={(node) => {
								itemRefs.current[index] = node;
							}}
						>
							{!onHome ? (
								<a
									href={item.to === 'hero' ? '/' : `/#${item.to}`}
									aria-label={item.name}
									className={className}
									onClick={(event) => {
										if (
											event.button !== 0 ||
											event.metaKey ||
											event.ctrlKey ||
											event.shiftKey ||
											event.altKey
										) {
											return;
										}
										event.preventDefault();
										navigate(item.to === 'hero' ? '/' : `/#${item.to}`);
									}}
								>
									{item.icon}
									<span className="nav-label">{item.name}</span>
								</a>
							) : (
								<Link
									activeClass="active"
									to={item.to}
									href={`#${item.to}`}
									spy={true}
									smooth={!reduce}
									offset={item.offset}
									duration={reduce ? 0 : 700}
									aria-label={item.name}
									aria-current={active ? 'page' : undefined}
									className={className}
									onClick={() => setActiveIndex(index)}
								>
									{item.icon}
									<span className="nav-label">{item.name}</span>
								</Link>
							)}
						</div>
					);
				})}
			</div>
		</nav>
	);
};

export default Navigation;
