import { useEffect } from 'react';
import Header from './components/layout/Header';
import Hero from './components/hero/Hero';
import Navigation from './components/layout/Navlinks';
import About from './components/about/About';
import Projects from './components/projects/Projects';
import TechStack from './components/tech-stack/TechStack';
import Footer from './components/layout/Footer';
import AppProvider from './util/Context';
import Contact from './components/contact/Contact';
import PageIntro from './components/layout/PageIntro';
import ScrollProgress from './components/layout/ScrollProgress';
import LatestWriting from './components/writing/LatestWriting';
import ExperiencePage from './pages/ExperiencePage';
import WritingPage from './pages/WritingPage';
import { scrollToHash, useHash, usePathname } from './lib/router';

function HomePage() {
	const hash = useHash();

	useEffect(() => {
		if (!hash) return;
		const id = window.setTimeout(() => scrollToHash(hash), 40);
		return () => window.clearTimeout(id);
	}, [hash]);

	return (
		<>
			<Hero />
			<div className="content-band relative">
				<div className="content-band-ambient" aria-hidden />
				<div className="content-band-noise" aria-hidden />
				<div className="content-band-grid" aria-hidden />
				<div className="content-band-glow content-band-glow--a" aria-hidden />
				<div className="content-band-glow content-band-glow--b" aria-hidden />

				<div className="content-band-inner relative z-10">
					<About />
					<Projects />
					<TechStack />
					<LatestWriting />
					<Contact />
				</div>
			</div>
		</>
	);
}

function AppShell() {
	const pathname = usePathname();
	const page =
		pathname === '/experience' ? (
			<ExperiencePage />
		) : pathname === '/writing' ? (
			<WritingPage />
		) : (
			<HomePage />
		);

	useEffect(() => {
		const titles: Record<string, string> = {
			'/': 'Domeh John Kelvin',
			'/experience': 'Experience · Domeh John Kelvin',
			'/writing': 'Writing · Domeh John Kelvin',
		};
		document.title = titles[pathname] ?? 'Domeh John Kelvin';
	}, [pathname]);

	return (
		<div className="app-shell relative w-full font-sans antialiased">
			<ScrollProgress />
			<div className="relative z-10 mx-auto 2xl:max-w-7xl">
				<Header />
				{page}
				<Navigation />
				<Footer />
			</div>
		</div>
	);
}

function App() {
	return (
		<AppProvider>
			<PageIntro>
				<AppShell />
			</PageIntro>
		</AppProvider>
	);
}

export default App;
