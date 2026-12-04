/**
 * Unknowns live in this file. Render the bracketed strings as written.
 * They are placeholders, not finished copy.
 * The order email is the address from the catalog handoff.
 */
export const site = {
  brandName: "GDP DRESSING",
  ownerName: "Giovanni De Pace",
  orderEmail: "giannidepace@gmail.com",
  instagramHandle: "[Instagram handle — TBD]",
  /** Profile URL is unknown, so the link goes to Instagram's home until a handle exists. */
  instagramUrl: "https://www.instagram.com/",
  shippingTerms: "[Shipping terms — TBD]",
  orderingTerms: "[Ordering terms — TBD]",
  aboutText: "[About text — TBD]",
  requestNotice:
    "This is a request, not a purchase. Giovanni will reply with availability, total, and shipping.",
  orderSubject: "GDP DRESSING order request",
} as const;

/**
 * Photos kept as printed. Do not upscale or replace them here.
 * uc-popp is overexposed; the other five are low resolution.
 */
export const needsBetterPhoto = [
  "uc-popp",
  "merkin-crab",
  "u-c-jungle-popp",
  "howy-popp",
  "howy-popp-articulated",
  "fd-jungle",
] as const;

export type NeedsBetterPhotoId = (typeof needsBetterPhoto)[number];

const needsBetterPhotoSet = new Set<string>(needsBetterPhoto);

export function productNeedsBetterPhoto(id: string): boolean {
  return needsBetterPhotoSet.has(id);
}
