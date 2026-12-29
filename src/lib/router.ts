import { useSyncExternalStore } from 'react';

const listeners = new Set<() => void>();

function emit() {
	listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
	listeners.add(listener);
	window.addEventListener('popstate', listener);
	return () => {
		listeners.delete(listener);
		window.removeEventListener('popstate', listener);
	};
}

function getPathname() {
	return window.location.pathname;
}

function getHash() {
	return window.location.hash;
}

export function usePathname() {
	return useSyncExternalStore(subscribe, getPathname, () => '/');
}

export function useHash() {
	return useSyncExternalStore(subscribe, getHash, () => '');
}

export function navigate(to: string) {
	const url = new URL(to, window.location.origin);
	const next = `${url.pathname}${url.search}${url.hash}`;
	const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;

	if (next === current) {
		if (url.hash) {
			scrollToHash(url.hash);
		} else {
			window.scrollTo(0, 0);
		}
		return;
	}

	window.history.pushState({}, '', next);
	emit();

	if (url.hash) {
		requestAnimationFrame(() => scrollToHash(url.hash));
		return;
	}

	window.scrollTo(0, 0);
}

export function scrollToHash(hash: string) {
	const id = hash.replace(/^#/, '');
	if (!id) {
		window.scrollTo(0, 0);
		return;
	}

	const node = document.getElementById(id);
	if (!node) return;

	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	node.scrollIntoView({
		behavior: reduce ? 'auto' : 'smooth',
		block: 'start',
	});
}

export function isPlainLeftClick(event: {
	button: number;
	metaKey: boolean;
	ctrlKey: boolean;
	shiftKey: boolean;
	altKey: boolean;
}) {
	return (
		event.button === 0 &&
		!event.metaKey &&
		!event.ctrlKey &&
		!event.shiftKey &&
		!event.altKey
	);
}
