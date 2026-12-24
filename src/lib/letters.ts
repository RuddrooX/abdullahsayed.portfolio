/** A 4x4 dot alphabet. 4x4 is the smallest square grid where an S stays readable. */
export const letters = {
  A: "0110100111111001",
  B: "1110111010011110",
  D: "1110100110011110",
  E: "1111111010001111",
  H: "1001111110011001",
  L: "1000100010001111",
  S: "0111110000111110",
  U: "1001100110010110",
  Y: "1001011001100110",
} as const;

export type Letter = keyof typeof letters;
