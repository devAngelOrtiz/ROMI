export function capitalizeName(name: string): string {
	if (!name) return "";
	const lower = name.toLowerCase();
	return lower.charAt(0).toUpperCase() + lower.slice(1);
}
