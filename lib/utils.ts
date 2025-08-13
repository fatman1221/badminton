export function cn(...classes: Array<string | false | null | undefined>): string {
	return classes.filter(Boolean).join(' ');
}

export function formatPrice(value: number, currency: string = 'CNY', locale: string = 'zh-CN'): string {
	try {
		return new Intl.NumberFormat(locale, {
			style: 'currency',
			currency,
			minimumFractionDigits: 0,
		}).format(value);
	} catch {
		return `${value}`;
	}
} 