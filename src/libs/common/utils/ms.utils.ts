// типы единиц времени
//  или см 31 минута в видео
export type Milliseconds = 'ms' | 'millisecond' | 'milliseconds';
export type Seconds = 's' | 'sec' | 'secs' | 'second' | 'seconds';
export type Minutes = 'm' | 'min' | 'mins' | 'minute' | 'minutes';
export type Hours = 'h' | 'hr' | 'hrs' | 'hour' | 'hours';
export type Days = 'd' | 'day' | 'days';

// общий тип
export type Unit = Milliseconds | Seconds | Minutes | Hours | Days;

// любой регистр (UPPER + lower)
export type UnitAnyCase = Unit | Uppercase<Unit> | Lowercase<Unit>;

// строка вида "10m", "1 minute"
export type StringValue =
	`${number}${number}${UnitAnyCase}${number}${UnitAnyCase}`;

/**
 * Преобразует строку времени в миллисекунды
 * Пример: "1 minute" → 60000
 */
export function ms(value: StringValue): number {
	const normalized = value.trim().toLowerCase();

	// разделяем число и юнит
	const match = normalized.match(/^(\d+)\s*([a-z]+)$/);

	if (!match) {
		throw new Error(`Invalid time format: ${value}`);
	}

	const amount = Number(match[1]);
	const unit = match[2] as Unit;

	switch (unit) {
		case 'ms':
		case 'millisecond':
		case 'milliseconds':
			return amount;

		case 's':
		case 'sec':
		case 'secs':
		case 'second':
		case 'seconds':
			return amount * 1000;

		case 'm':
		case 'min':
		case 'mins':
		case 'minute':
		case 'minutes':
			return amount * 60 * 1000;

		case 'h':
		case 'hr':
		case 'hrs':
		case 'hour':
		case 'hours':
			return amount * 60 * 60 * 1000;

		case 'd':
		case 'day':
		case 'days':
			return amount * 24 * 60 * 60 * 1000;

		default:
			throw new Error(`Unsupported unit: ${unit}`);
	}
}
