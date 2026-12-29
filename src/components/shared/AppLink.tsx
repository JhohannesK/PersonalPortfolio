import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { isPlainLeftClick, navigate } from '../../lib/router';

type AppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
	href: string;
	children: ReactNode;
};

export default function AppLink({
	href,
	children,
	onClick,
	...rest
}: AppLinkProps) {
	function handleClick(event: MouseEvent<HTMLAnchorElement>) {
		onClick?.(event);
		if (event.defaultPrevented) return;
		if (!isPlainLeftClick(event)) return;
		if (href.startsWith('http') || href.startsWith('mailto:')) return;

		event.preventDefault();
		navigate(href);
	}

	return (
		<a href={href} onClick={handleClick} {...rest}>
			{children}
		</a>
	);
}
