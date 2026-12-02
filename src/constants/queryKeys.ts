const COMPONENTS = "components";
const CATEGORIES = "categories";
const ADJUSTMENTS = "adjustments";

export const KEYS = {
  components: [COMPONENTS],
  component: (componentId: string) => [COMPONENTS, componentId],

  categories: [CATEGORIES],
  category: (categoryId: string) => [CATEGORIES, categoryId],

  adjustments: [ADJUSTMENTS],
  // Starts with ADJUSTMENTS, so invalidating KEYS.adjustments refreshes it too.
  componentAdjustments: (componentId: string) => [
    ADJUSTMENTS,
    COMPONENTS,
    componentId,
  ],
} as const;
