import { cn } from '@/lib/utils';

type WordmarkProps = {
	className?: string;
};

export function Wordmark({ className }: WordmarkProps) {
	return (
		<span className={cn('site-wordmark', className)}>
			<code>
				{'<'}Domeh.
				<span className="site-wordmark-accent">dev</span>
				{'/>'}
			</code>
		</span>
	);
}
