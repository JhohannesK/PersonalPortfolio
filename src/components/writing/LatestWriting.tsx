import AppLink from '../shared/AppLink';
import { LATEST_WRITING } from '../../data/content/writing';

export default function LatestWriting() {
	return (
		<section
			id="writing"
			className="latest-writing relative z-10 px-5 pb-8 pt-16 md:pt-20"
			aria-labelledby="latest-writing-heading"
		>
			<div className="mx-auto max-w-5xl">
				<div className="latest-writing-head">
					<h2 id="latest-writing-heading" className="latest-writing-title">
						Latest writing
					</h2>
					<AppLink href="/writing" className="latest-writing-all">
						All writing -&gt;
					</AppLink>
				</div>
				<ul className="writing-ledger">
					{LATEST_WRITING.map((post) => (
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
			</div>
		</section>
	);
}
