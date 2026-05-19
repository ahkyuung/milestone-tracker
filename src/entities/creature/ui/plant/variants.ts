export const PLANT_VARIANTS = {
  a: {
    pot: "#b06a44",
    potDeep: "#7a3e1a",
    leaf: "#6a8a3e",
    leafDeep: "#3a541e",
    leafLight: "#a8c878",
    bloom: "#c46834",
  },
  b: {
    pot: "#6e8a96",
    potDeep: "#3e5868",
    leaf: "#8a9a48",
    leafDeep: "#566630",
    leafLight: "#bccc7a",
    bloom: "#c8a838",
  },
} as const;

export type PlantVariant = keyof typeof PLANT_VARIANTS;
