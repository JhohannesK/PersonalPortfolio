import AppLink from '../components/shared/AppLink';
import { WRITING_POSTS } from '../data/content/writing';

export default function WritingPage() {
	return (
		<main className="inner-page">
			<header className="inner-page-header">
				<AppLink href="/" className="inner-page-back">
					{'<- Home'}
				</AppLink>
				<p className="inner-page-eyebrow">WRITING</p>
				<h1 className="inner-page-title">Notes on building software</h1>
			</header>

			<ul className="writing-ledger">
				{WRITING_POSTS.map((post) => (
					<li key={post.href} className="writing-ledger-row">
						<a
							href={post.href}
							target="_blank"
							rel="noopener noreferrer"
							className="writing-ledger-link"
						>
							<span className="writing-ledger-copy">
								<span className="writing-ledger-title">{post.title}</span>
								<span className="writing-ledger-summary">{post.summary}</span>
							</span>
							<span className="writing-ledger-meta">
								<time dateTime={post.date}>{post.dateLabel}</time>
								<span>{post.platform}</span>
							</span>
						</a>
					</li>
				))}
			</ul>
		</main>
	);
}
