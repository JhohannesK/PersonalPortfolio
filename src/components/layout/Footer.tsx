import { Link } from 'react-scroll';
import { FaArrowUp } from 'react-icons/fa';
import AppLink from '../shared/AppLink';
import { usePathname } from '../../lib/router';

const footerLinks = [
	{ to: 'hero', href: '/', label: 'Home', offset: 0 },
	{ to: 'about', href: '/#about', label: 'About', offset: 100 },
	{ to: 'projects', href: '/#projects', label: 'Projects', offset: 150 },
	{ to: 'stack', href: '/#stack', label: 'Stack', offset: 130 },
	{ to: 'writing', href: '/writing', label: 'Writing', offset: 0 },
	{ to: 'contact', href: '/#contact', label: 'Contact', offset: 200 },
] as const;

const Footer = () => {
	const pathname = usePathname();
	const onHome = pathname === '/';

	return (
		<footer id="footer" className="site-footer relative mt-6">
			<div className="site-footer-ambient" aria-hidden />
			<div className="site-footer-noise" aria-hidden />

			<div className="site-footer-inner relative mx-auto max-w-6xl px-5 pb-8 pt-14 md:pb-10 md:pt-16">
				<div className="site-footer-topline" aria-hidden />

				<div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
					<div className="site-footer-brand max-w-md">
						<p className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-accent-soft/85">
							Portfolio
						</p>
						<p className="mt-3 text-2xl font-semibold tracking-tight text-fg md:text-3xl">
							Domeh John Kelvin
						</p>
						<p className="mt-2 text-sm leading-relaxed text-muted md:text-[0.95rem]">
							Full-stack software engineer in Accra. ASP.NET Core, React,
							React Native, Postgres.
						</p>
					</div>

					<nav
						className="site-footer-nav flex flex-wrap gap-x-1 gap-y-2"
						aria-label="Footer"
					>
						{footerLinks.map(({ to, href, label, offset }) => {
							if (to === 'writing' || !onHome) {
								return (
									<AppLink
										key={label}
										href={href}
										className="site-footer-nav-link"
									>
										{label}
									</AppLink>
								);
							}

							return (
								<Link
									key={to}
									to={to}
									spy
									smooth
									offset={offset}
									duration={700}
									href={`#${to}`}
									className="site-footer-nav-link"
								>
									{label}
								</Link>
							);
						})}
					</nav>
				</div>

				<div className="site-footer-bottom mt-12 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
					<p className="text-xs text-muted-strong">
						<span className="text-muted">© {new Date().getFullYear()}</span>
						{' · '}
						<span className="text-muted-strong">Built with care</span>
					</p>

					{onHome ? (
						<Link
							to="hero"
							smooth
							offset={0}
							duration={600}
							href="#hero"
							className="site-footer-top"
						>
							<span>Back to top</span>
							<span className="site-footer-top-icon" aria-hidden>
								<FaArrowUp className="text-sm" />
							</span>
						</Link>
					) : (
						<button
							type="button"
							className="site-footer-top"
							onClick={() => {
								const reduce = window.matchMedia(
									'(prefers-reduced-motion: reduce)',
								).matches;
								window.scrollTo({
									top: 0,
									behavior: reduce ? 'auto' : 'smooth',
								});
							}}
						>
							<span>Back to top</span>
							<span className="site-footer-top-icon" aria-hidden>
								<FaArrowUp className="text-sm" />
							</span>
						</button>
					)}
				</div>
			</div>
		</footer>
	);
};

export default Footer;
