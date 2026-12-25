/** Full intro; substring `ACCENT` is highlighted. */
export const ABOUT_INTRO_FULL =
	"I'm a software engineer who goes deep rather than wide, focused on building high-quality software that makes a real impact.";

export const ABOUT_INTRO_ACCENT = 'software engineer';

export const ABOUT_PROOF = [
	{
		stat: '5,000+',
		label: 'staff',
		detail:
			'Built and maintain an ASP.NET Core, Postgres, and React ticketing platform for a major telecom enterprise via Adaptive Computer Solutions, including Entra ID integration.',
	},
	{
		stat: '1,000+',
		label: 'downloads',
		detail: 'Shipped a production React Native mobile app end to end.',
	},
	{
		stat: '3.5+',
		label: 'years',
		detail:
			'Full-stack web, mobile, and real-time (SSE) products, based in Accra.',
	},
] as const;

export const ABOUT_WORKFLOW = [
	{
		label: 'Core stack',
		value: 'TypeScript, React, Next.js, React Native, ASP.NET Core, PostgreSQL, Prisma, Tailwind',
	},
	{
		label: 'Systems',
		value: 'Real-time SSE, Entra ID and auth flows, API design, end-to-end deployment',
	},
	{
		label: 'Workflow',
		value: 'Daily AI-assisted engineering from architecture through production shipping',
	},
] as const;

export const ABOUT_AVAILABILITY =
	'Based in Accra. Open to remote engineering roles and select product builds.';

export const ACS_CASE = {
	kicker: 'Enterprise experience',
	title: 'Adaptive Computer Solutions (ACS)',
	kind: 'Production work. No public repository.',
	problem: {
		label: 'Problem',
		body: 'Internal IT and operations ticketing at enterprise scale, where staff needed one place to raise, route, and resolve work.',
	},
	architecture: {
		label: 'Architecture',
		body: 'ASP.NET Core API, PostgreSQL, React client, and Microsoft Entra ID for SSO.',
		nodes: ['React', 'ASP.NET Core', 'PostgreSQL'] as const,
		auth: 'Entra ID SSO',
	},
	role: {
		label: 'Role',
		body: 'Full-stack ownership: schema, APIs, Entra ID auth, React UI, and production operations.',
	},
	impact: {
		label: 'Impact',
		body: 'Serves 5,000+ staff at a major telecom enterprise.',
	},
} as const;
