type SpeciesIndexProps = {
  sheet: "saltwater" | "freshwater";
};

const sheets = {
  saltwater: {
    src: "/species/sw-species-index.jpg",
    width: 2000,
    height: 1289,
    alt: "Saltwater species index sheet. Silhouettes labeled Sea Bass, Striped Bass, Mahi, Shark, Bonefish, Permit, Tarpon, GT, Tuna, Wahoo, Jack, Rooster, Bluefish, Cod, Marlin, Trigger, and Parrot.",
    testId: "species-index-saltwater",
  },
  freshwater: {
    src: "/species/fw-species-index.jpg",
    width: 1891,
    height: 845,
    alt: "Freshwater species index sheet. Silhouettes labeled Peacock Bass, Arapaima, Dorado, Payara, and Pike.",
    testId: "species-index-freshwater",
  },
} as const;

export function SpeciesIndex({ sheet }: SpeciesIndexProps) {
  const image = sheets[sheet];
  return (
    <img
      className="species-sheet"
      src={image.src}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading="lazy"
      decoding="async"
      data-testid={image.testId}
    />
  );
}
