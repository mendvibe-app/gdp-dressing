import type { Product } from "./types";

export type SpeciesId =
  | "bonefish"
  | "tarpon"
  | "gt"
  | "tuna"
  | "shark"
  | "marlin"
  | "mahi"
  | "wahoo"
  | "bass"
  | "arapaima"
  | "sailfish";

type SpeciesDef = {
  id: SpeciesId;
  label: string;
  /** True when this word is printed on a species-index sheet. */
  onIndexSheet: boolean;
  test: (name: string) => boolean;
};

/**
 * catalog.json has no species field. These chips match species words that
 * already appear in the printed product name. They do not guess a target
 * fish for a generic pattern such as Ultimate Candy or Bone Deceiver.
 * Sailfish is printed on two frame names and is not on the silhouette sheets.
 * "Bass" matches the word Bass only. It is not assigned to Sea, Striped, or Peacock bass.
 */
export const speciesList: readonly SpeciesDef[] = [
  {
    id: "bonefish",
    label: "Bonefish",
    onIndexSheet: true,
    test: (name) => /bonefish/i.test(name),
  },
  {
    id: "tarpon",
    label: "Tarpon",
    onIndexSheet: true,
    test: (name) => /tarpon/i.test(name),
  },
  {
    id: "gt",
    label: "GT",
    onIndexSheet: true,
    test: (name) => /(^|[^A-Za-z])GT([^A-Za-z]|$)/.test(name),
  },
  {
    id: "tuna",
    label: "Tuna",
    onIndexSheet: true,
    test: (name) => /tuna/i.test(name),
  },
  {
    id: "shark",
    label: "Shark",
    onIndexSheet: true,
    test: (name) => /shark/i.test(name),
  },
  {
    id: "marlin",
    label: "Marlin",
    onIndexSheet: true,
    test: (name) => /marlin/i.test(name),
  },
  {
    id: "mahi",
    label: "Mahi",
    onIndexSheet: true,
    test: (name) => /mahi/i.test(name),
  },
  {
    id: "wahoo",
    label: "Wahoo",
    onIndexSheet: true,
    test: (name) => /wahoo/i.test(name),
  },
  {
    id: "bass",
    label: "Bass",
    onIndexSheet: true,
    test: (name) => /\bbass\b/i.test(name),
  },
  {
    id: "arapaima",
    label: "Arapaima",
    onIndexSheet: true,
    test: (name) => /arapaima/i.test(name),
  },
  {
    id: "sailfish",
    label: "Sailfish",
    onIndexSheet: false,
    test: (name) => /sail\s*fish/i.test(name),
  },
];

const byId = new Map(speciesList.map((species) => [species.id, species]));

export function speciesById(id: string): SpeciesDef | undefined {
  return byId.get(id as SpeciesId);
}

export function matchingSpecies(name: string): SpeciesDef[] {
  return speciesList.filter((species) => species.test(name));
}

export function matchingSpeciesIds(name: string): SpeciesId[] {
  return matchingSpecies(name).map((species) => species.id);
}

export function speciesOptionsFor(products: Product[]): SpeciesDef[] {
  return speciesList.filter((species) => products.some((product) => species.test(product.name)));
}

export function productMatchesSpecies(product: Product, speciesId: string | null): boolean {
  if (!speciesId) return true;
  const species = speciesById(speciesId);
  if (!species) return true;
  return species.test(product.name);
}
