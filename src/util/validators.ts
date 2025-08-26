export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const phoneRegex = /^\+?[1-9]\d{1,14}$/;

export function isValidEmail(email: string): boolean {
	return emailRegex.test(email);
}

export function isValidPhone(phone: string): boolean {
	return phoneRegex.test(phone);
}
