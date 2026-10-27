// Sets the --i custom property read by the `reveal` utility to offset its entrance delay.
export const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;
