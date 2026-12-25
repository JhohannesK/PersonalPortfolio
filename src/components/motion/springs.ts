export const springSnappy = {
	type: 'spring' as const,
	stiffness: 420,
	damping: 32,
};

export const springLush = {
	type: 'spring' as const,
	stiffness: 170,
	damping: 18,
};

export const springSoft = {
	type: 'spring' as const,
	stiffness: 260,
	damping: 24,
};

export const springCurtain = {
	type: 'spring' as const,
	stiffness: 68,
	damping: 16,
	mass: 0.85,
};

export const springMagnet = {
	stiffness: 300,
	damping: 18,
	mass: 0.35,
};

export const springTilt = {
	stiffness: 170,
	damping: 16,
	mass: 0.32,
};

export const springProgress = {
	stiffness: 140,
	damping: 28,
	restDelta: 0.001,
};
