
export function parseQuantity(input: unknown): number {
    if (
        typeof input === 'number' &&
        input >= 1 &&
        input <= 99 &&
        Number.isInteger(input)
    ) {
        return input;
    }
    throw new Error('Invalid quantity');

}