export type ExperienceRole = {
	dates: string;
	place: string;
	role: string;
	company: string;
	note?: string;
	bullets: string[];
	tech: string[];
};

export type Certification = {
	title: string;
	issuer: string;
	year: string;
	verifyHref?: string;
};

export const EXPERIENCE_ROLES: ExperienceRole[] = [
	{
		dates: 'Nov 2024 to Present',
		place: 'Accra',
		role: 'Software Engineer',
		company: 'Adaptive Computer Solutions (ACS)',
		note: 'Client: a major telecom enterprise',
		bullets: [
			'I designed and maintain an enterprise ticketing platform used by 5,000+ staff, handling 10,000+ tickets per month through multi-level approvals, RBAC and SLA breach alerts.',
			'I built the Frontline Assistance app, now used by 1,000+ agents.',
			'I automated onboarding with Entra ID and Active Directory, removing the manual account setup for new staff.',
			'I mentor junior developers and review code for the team.',
		],
		tech: [
			'ASP.NET Core',
			'PostgreSQL',
			'React',
			'Entra ID',
			'Active Directory',
		],
	},
	{
		dates: 'Nov 2023 to Oct 2024',
		place: 'Accra',
		role: 'IT / National Service',
		company: 'Access Bank',
		bullets: [
			'I designed Power Automate workflows that automated SSL/TLS certificate provisioning, approval, and renewal.',
			'I delivered automated expiry alerts to the IT Security team and cut manual certificate work.',
			'I partnered with Infrastructure to add three production servers for a banking estate.',
			'I wrote architecture documentation that sped up onboarding for new engineers.',
		],
		tech: ['Power Automate', 'SSL/TLS', 'Windows Server'],
	},
	{
		dates: 'Mar 2023 to Nov 2024',
		place: 'Berlin',
		role: 'Software Engineer',
		company: 'Wonchunii Limited',
		note: 'Remote, part-time. Side job alongside the other roles.',
		bullets: [
			'I designed and implemented a high-performance website for tennis club executives.',
			'I implemented server-side authentication with Next.js SSR.',
			'I built a custom calendar for club events and an in-app calendar for players.',
		],
		tech: ['Next.js', 'React', 'TypeScript'],
	},
	{
		dates: 'Nov 2022 to Feb 2023',
		place: 'North Carolina',
		role: 'Software Engineer Intern',
		company: 'JLS Trading Co.',
		note: 'Remote',
		bullets: [
			'I worked on an Amazon inventory management system.',
			'I developed a target analyzer page using React, TypeScript, GraphQL, and Jest.',
			'I led a team to develop a Health Checks page for product issue management.',
		],
		tech: ['React', 'TypeScript', 'GraphQL', 'Jest'],
	},
];

export const PUBLICATION = {
	title: 'VisioMark: An AI-powered multiple-choice sheet grading system',
	authors: 'J. K. Domeh, E. K. Akowuah, B. Apeatu',
	dateLabel: 'Sept 2023',
	doiHref: 'https://doi.org/10.13140/RG.2.2.12796.31368',
	codeHref: 'https://github.com/VisioMark',
} as const;

export const CERTIFICATIONS: Certification[] = [
	{
		title: 'ISC2 Certified in Cybersecurity',
		issuer: 'ISC2',
		year: '2023',
	},
	{
		title: 'Google Cybersecurity',
		issuer: 'Coursera',
		year: '2024',
		verifyHref:
			'https://www.coursera.org/account/accomplishments/specialization/certificate/U7BPLDHX6MBP',
	},
	{
		title: 'Cisco Networking Essentials',
		issuer: 'Cisco',
		year: '2021',
		verifyHref:
			'https://www.credly.com/badges/ba2d4dc7-8679-46e6-8e1c-f883e616b78b/public_url',
	},
	{
		title: 'SQL for Data Science',
		issuer: 'Coursera',
		year: '2021',
		verifyHref:
			'https://www.coursera.org/account/accomplishments/certificate/9BKVPRKPPCKH',
	},
	{
		title: 'Python Data Structures',
		issuer: 'Coursera',
		year: '2021',
		verifyHref:
			'https://www.coursera.org/account/accomplishments/certificate/FXNK7QJ6GGJN',
	},
	{
		title: 'Programming for Everybody',
		issuer: 'Coursera',
		year: '2021',
		verifyHref:
			'https://www.coursera.org/account/accomplishments/certificate/B76Z7DA9RMTB',
	},
];

export const AWARDS_EDUCATION = [
	{
		title: 'BSc Computer Engineering',
		detail: 'KNUST, 2019 to 2023, First Class Honours',
	},
	{
		title: 'Excellent Student Award',
		detail: 'KNUST, 2021',
	},
] as const;
