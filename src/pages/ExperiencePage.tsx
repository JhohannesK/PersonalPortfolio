import ProofFigures from '../components/shared/ProofFigures';
import AppLink from '../components/shared/AppLink';
import { EXPERIENCE_FIGURES } from '../data/content/figures';
import {
	AWARDS_EDUCATION,
	CERTIFICATIONS,
	EXPERIENCE_ROLES,
	PUBLICATION,
} from '../data/content/experience';

export default function ExperiencePage() {
	return (
		<main className="inner-page">
			<header className="inner-page-header">
				<AppLink href="/" className="inner-page-back">
					{'<- Home'}
				</AppLink>
				<p className="inner-page-eyebrow">EXPERIENCE</p>
				<h1 className="inner-page-title">Work history & credentials</h1>
			</header>

			<section
				className="inner-page-section"
				aria-labelledby="highlights-heading"
			>
				<h2 id="highlights-heading" className="inner-page-section-title">
					Highlights
				</h2>
				<ProofFigures figures={EXPERIENCE_FIGURES} className="proof-figures--page" />
			</section>

			<section className="inner-page-section" aria-labelledby="work-heading">
				<h2 id="work-heading" className="inner-page-section-title">
					Work
				</h2>
				<ol className="experience-timeline">
					{EXPERIENCE_ROLES.map((role) => (
						<li key={`${role.company}-${role.dates}`} className="experience-role">
							<div className="experience-role-meta">
								<p className="experience-role-dates">{role.dates}</p>
								<p className="experience-role-place">{role.place}</p>
							</div>
							<div className="experience-role-body">
								<h3 className="experience-role-title">{role.role}</h3>
								<p className="experience-role-company">{role.company}</p>
								{role.note ? (
									<p className="experience-role-note">{role.note}</p>
								) : null}
								<ul className="experience-role-bullets">
									{role.bullets.map((bullet) => (
										<li key={bullet}>{bullet}</li>
									))}
								</ul>
								<ul className="experience-role-tech">
									{role.tech.map((item) => (
										<li key={item}>{item}</li>
									))}
								</ul>
							</div>
						</li>
					))}
				</ol>
			</section>

			<section
				className="inner-page-section"
				aria-labelledby="publications-heading"
			>
				<h2 id="publications-heading" className="inner-page-section-title">
					Publications
				</h2>
				<article className="publication-row">
					<h3 className="publication-title">{PUBLICATION.title}</h3>
					<p className="publication-authors">{PUBLICATION.authors}</p>
					<p className="publication-date">{PUBLICATION.dateLabel}</p>
					<p className="publication-links">
						<a
							href={PUBLICATION.doiHref}
							target="_blank"
							rel="noopener noreferrer"
						>
							DOI
						</a>
						<a
							href={PUBLICATION.codeHref}
							target="_blank"
							rel="noopener noreferrer"
						>
							Code
						</a>
					</p>
				</article>
			</section>

			<section
				className="inner-page-section"
				aria-labelledby="certifications-heading"
			>
				<h2 id="certifications-heading" className="inner-page-section-title">
					Certifications
				</h2>
				<ul className="cert-ledger">
					{CERTIFICATIONS.map((cert) => (
						<li key={cert.title} className="cert-ledger-row">
							<div>
								<p className="cert-ledger-title">{cert.title}</p>
								<p className="cert-ledger-meta">
									{cert.issuer}
									<span aria-hidden="true"> · </span>
									{cert.year}
								</p>
							</div>
							{cert.verifyHref ? (
								<a
									href={cert.verifyHref}
									target="_blank"
									rel="noopener noreferrer"
									className="cert-ledger-verify"
								>
									Verify
								</a>
							) : (
								<span className="cert-ledger-verify cert-ledger-verify--empty" />
							)}
						</li>
					))}
				</ul>
			</section>

			<section
				className="inner-page-section"
				aria-labelledby="awards-heading"
			>
				<h2 id="awards-heading" className="inner-page-section-title">
					Awards & Education
				</h2>
				<ul className="award-ledger">
					{AWARDS_EDUCATION.map((item) => (
						<li key={item.title} className="award-ledger-row">
							<p className="award-ledger-title">{item.title}</p>
							<p className="award-ledger-detail">{item.detail}</p>
						</li>
					))}
				</ul>
			</section>
		</main>
	);
}
