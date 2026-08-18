export const CATEGORY_HIERARCHY = {
  "Matching Jewellery": [
    "matching bracelets",
    "matching necklace",
    "matching rings",
    "matching personalised jewellery",
  ],
  "Jewellery": [
    "earrings",
    "rings",
    "necklaces",
    "personalised jewellery",
    "charm bar",
    "permanent bracelets",
    "Bracelets",
  ]
};

export type MainCategory = keyof typeof CATEGORY_HIERARCHY;
export type SubCategory = typeof CATEGORY_HIERARCHY[MainCategory][number];

// Helper to find the main category of a given subcategory
export function getMainCategory(subCategory: string): MainCategory | null {
  for (const [main, subs] of Object.entries(CATEGORY_HIERARCHY)) {
    if (subs.includes(subCategory)) {
      return main as MainCategory;
    }
  }
  return null;
}
