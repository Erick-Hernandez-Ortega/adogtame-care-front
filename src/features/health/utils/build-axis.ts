const STEPS: number[] = [1, 2, 2.5, 5, 10];
const INTERVALS: number = 3;

/** The smallest round number not below a value, such as 0.25, 2 or 5. */
function roundUp(value: number): number {
    const magnitude: number = 10 ** Math.floor(Math.log10(value));
    const step: number = STEPS.find((candidate): boolean => candidate * magnitude >= value) ?? 10;

    return step * magnitude;
}

/** Round values that enclose a range of positive numbers, a few of them. */
export function buildAxis(minimum: number, maximum: number): number[] {
    // A flat series still needs room above and below.
    const margin: number = maximum === minimum ? maximum * 0.05 : (maximum - minimum) * 0.1;
    const low: number = Math.max(minimum - margin, 0);
    const high: number = maximum + margin;
    const step: number = roundUp((high - low) / INTERVALS);
    const first: number = Math.floor(low / step);
    const count: number = Math.ceil(high / step) - first + 1;

    // Rounding away the noise of binary fractions.
    return Array.from({ length: count }, (_: unknown, index: number): number =>
        Number(((first + index) * step).toPrecision(12)),
    );
}
