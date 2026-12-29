export type WritingPost = {
	title: string;
	summary: string;
	date: string;
	dateLabel: string;
	platform: 'Hashnode' | 'dev.to';
	href: string;
};

export const WRITING_POSTS: WritingPost[] = [
	{
		title: 'Why Your Applications Need Optimistic Updates',
		summary:
			'How updating the UI before the server confirms makes apps feel faster, and how to roll back when a request fails.',
		date: '2024-06-11',
		dateLabel: '11 Jun 2024',
		platform: 'Hashnode',
		href: 'https://jhohannes.hashnode.dev/why-your-applications-need-optimistic-updates',
	},
	{
		title:
			'Understanding Coalescing and Logical OR in TypeScript: A Detailed Guide',
		summary:
			'When to use ?? versus || for default values, and why 0, false, and empty strings behave differently.',
		date: '2024-06-09',
		dateLabel: '9 Jun 2024',
		platform: 'Hashnode',
		href: 'https://jhohannes.hashnode.dev/understanding-coalescing-and-logical-or-in-typescript-a-detailed-guide',
	},
	{
		title: 'How to set up an express server with typescript.',
		summary:
			'A beginner setup for Express with TypeScript, tsconfig, and a simple typed server.',
		date: '2023-07-16',
		dateLabel: '16 Jul 2023',
		platform: 'Hashnode',
		href: 'https://jhohannes.hashnode.dev/how-to-set-up-an-express-server-with-typescript',
	},
	{
		title: 'Installing Tensorflow(with GPU support) in linux or WSL',
		summary:
			'Steps for CUDA, cuDNN, and TensorFlow GPU support on Linux or WSL after a long install fight.',
		date: '2023-06-20',
		dateLabel: '20 Jun 2023',
		platform: 'Hashnode',
		href: 'https://jhohannes.hashnode.dev/installing-tensorflowwith-gpu-support-in-linux-or-wsl',
	},
	{
		title: 'Adding SSH-key to GitHub',
		summary:
			'Generate an SSH key, add it to the agent, and register it on GitHub so pushes stop asking for a password.',
		date: '2022-05-09',
		dateLabel: '9 May 2022',
		platform: 'Hashnode',
		href: 'https://jhohannes.hashnode.dev/adding-ssh-key-to-github',
	},
	{
		title: 'Wireplumber and pipewire in conflict (Arch linux)',
		summary:
			'A short fix for a WirePlumber and PipeWire package conflict during an Arch Linux update.',
		date: '2021-10-29',
		dateLabel: '29 Oct 2021',
		platform: 'dev.to',
		href: 'https://dev.to/_jhohannes/wireplumber-and-pipewire-in-conflict-arch-linux-1cif',
	},
	{
		title: 'Printing emojis in python',
		summary:
			'Three ways to print emoji in Python: Unicode escapes, CLDR names, and the emoji module.',
		date: '2021-10-24',
		dateLabel: '24 Oct 2021',
		platform: 'dev.to',
		href: 'https://dev.to/_jhohannes/printing-emojis-in-python-2dgg',
	},
	{
		title:
			'Arch linux with Realtek rtl8821ce kernel freezing when WIFI is connected',
		summary:
			'How a Realtek rtl8821ce driver and GRUB pci=noaer stopped kernel freezes when WiFi connected.',
		date: '2021-09-20',
		dateLabel: '20 Sep 2021',
		platform: 'dev.to',
		href: 'https://dev.to/_jhohannes/arch-linux-with-realtek-rtl8821ce-kernel-freezing-when-wifi-is-connected-492d',
	},
];

export const LATEST_WRITING = WRITING_POSTS.slice(0, 2);
