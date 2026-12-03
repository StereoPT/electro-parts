const COMPONENTS = "components";
const CATEGORIES = "categories";
const ADJUSTMENTS = "adjustments";

export const KEYS = {
  components: [COMPONENTS],
  component: (componentId: string) => [COMPONENTS, componentId],
  componentAdjustments: (componentId: string) => [
    COMPONENTS,
    componentId,
    ADJUSTMENTS,
  ],

  categories: [CATEGORIES],
  category: (categoryId: string) => [CATEGORIES, categoryId],
  categoryComponents: (categoryId: string) => [
    COMPONENTS,
    CATEGORIES,
    categoryId,
  ],

  adjustments: [ADJUSTMENTS],
} as const;
