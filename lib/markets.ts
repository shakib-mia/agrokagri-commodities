export type Destination = { name: string; at?: [lon: number, lat: number] };
export type Region = { name: string; places: Destination[] };

/** Historical destinations from the company profile. Not a statement of current trade. */
export const regions: readonly Region[] = [
  { name: "South Asia", places: [{ name: "India", at: [78, 22] }, { name: "Sri Lanka", at: [80.7, 7.8] }] },
  { name: "Southeast Asia", places: [
    { name: "Myanmar", at: [96, 20] }, { name: "Thailand", at: [101, 15] }, { name: "Cambodia", at: [105, 12.5] }, { name: "Vietnam", at: [107.5, 16] },
    { name: "Malaysia", at: [102, 4] }, { name: "Singapore", at: [103.8, 1.3] }, { name: "Brunei", at: [114.7, 4.5] }, { name: "Indonesia", at: [113, -2] },
  ] },
  { name: "East Asia", places: [{ name: "China", at: [104, 35] }, { name: "Hong Kong", at: [114.2, 22.3] }] },
  { name: "Middle East", places: [{ name: "UAE", at: [54, 24] }] },
  { name: "Europe & CIS", places: [{ name: "United Kingdom", at: [-2, 54] }, { name: "Russia", at: [60, 58] }] },
  { name: "Americas", places: [{ name: "United States", at: [-98, 39] }] },
  { name: "Africa", places: [{ name: "Africa (countries not named in the profile)" }] },
];

export const origin: [number, number] = [90.4, 23.7];
