import { Link } from 'react-scroll';
import {
	ABOUT_AVAILABILITY,
	ABOUT_INTRO_ACCENT,
	ABOUT_INTRO_FULL,
	ABOUT_PROOF,
	ABOUT_WORKFLOW,
	ACS_CASE,
} from '../../data/content/aboutStatement';

function AboutStatement() {
	const accentAt = ABOUT_INTRO_FULL.indexOf(ABOUT_INTRO_ACCENT);
	const before = ABOUT_INTRO_FULL.slice(0, accentAt);
	const after = ABOUT_INTRO_FULL.slice(
		accentAt + ABOUT_INTRO_ACCENT.length,
	);

	return (
		<p className="about-lead about-reveal">
			{before}
			<span className="about-lead-accent">{ABOUT_INTRO_ACCENT}</span>
			{after}
		</p>
	);
}

export default function AboutScrollReveal() {
	return (
		<div className="about-body">
			<p className="about-kicker about-reveal">About me</p>
			<AboutStatement />

			<ul className="about-proof about-reveal" data-delay="1">
				{ABOUT_PROOF.map((item) => (
					<li key={item.stat} className="about-proof-item">
						<p className="about-proof-stat">
							{item.stat}
							<span className="about-proof-label"> {item.label}</span>
						</p>
						<p className="about-proof-detail">{item.detail}</p>
					</li>
				))}
			</ul>

			<div className="about-workflow about-reveal" data-delay="2">
				{ABOUT_WORKFLOW.map((row) => (
					<p key={row.label} className="about-workflow-row">
						<span className="about-workflow-label">{row.label}</span>
						<span className="about-workflow-value">{row.value}</span>
					</p>
				))}
			</div>

			<article className="about-case about-reveal" data-delay="3">
				<p className="about-case-kicker">{ACS_CASE.kicker}</p>
				<div className="about-case-head">
					<h3 className="about-case-title">{ACS_CASE.title}</h3>
					<p className="about-case-kind">{ACS_CASE.kind}</p>
				</div>

				<dl className="about-case-grid">
					<div>
						<dt>{ACS_CASE.problem.label}</dt>
						<dd>{ACS_CASE.problem.body}</dd>
					</div>
					<div>
						<dt>{ACS_CASE.architecture.label}</dt>
						<dd>{ACS_CASE.architecture.body}</dd>
					</div>
					<div>
						<dt>{ACS_CASE.role.label}</dt>
						<dd>{ACS_CASE.role.body}</dd>
					</div>
					<div>
						<dt>{ACS_CASE.impact.label}</dt>
						<dd>{ACS_CASE.impact.body}</dd>
					</div>
				</dl>

				<div className="about-case-arch" aria-hidden="true">
					{ACS_CASE.architecture.nodes.map((node, index) => (
						<span key={node} className="about-case-arch-cluster">
							{index > 0 ? (
								<span className="about-case-arch-rule" />
							) : null}
							<span className="about-case-arch-node">{node}</span>
						</span>
					))}
					<span className="about-case-arch-auth">
						{ACS_CASE.architecture.auth}
					</span>
				</div>
			</article>

			<p className="about-availability about-reveal" data-delay="4">
				{ABOUT_AVAILABILITY}{' '}
				<Link
					to="projects"
					href="#projects"
					smooth
					duration={500}
					offset={-20}
					className="about-availability-link"
				>
					Selected work
				</Link>
				<span aria-hidden="true"> · </span>
				<Link
					to="contact"
					href="#contact"
					smooth
					duration={500}
					offset={-20}
					className="about-availability-link"
				>
					Contact
				</Link>
			</p>
		</div>
	);
}
