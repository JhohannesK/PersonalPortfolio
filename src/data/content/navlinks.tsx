import { FolderKanban, House, Mail, User } from 'lucide-react';

const iconClass = 'nav-icon';

export const nav = [
	{
		id: 0,
		offset: 0,
		icon: <House className={iconClass} strokeWidth={2.1} aria-hidden />,
		name: 'Home',
		to: 'hero',
	},
	{
		id: 1,
		offset: 100,
		icon: <User className={iconClass} strokeWidth={2.1} aria-hidden />,
		name: 'About',
		to: 'about',
	},
	{
		id: 2,
		offset: 150,
		icon: (
			<FolderKanban className={iconClass} strokeWidth={2.1} aria-hidden />
		),
		name: 'Projects',
		to: 'projects',
	},
	{
		id: 3,
		offset: 200,
		icon: <Mail className={iconClass} strokeWidth={2.1} aria-hidden />,
		name: 'Contact',
		to: 'contact',
	},
];
