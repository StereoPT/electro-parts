export const ROUTES = {
  home: "/",
  components: "/components",
  component: (componentId: string) => `/components/${componentId}`,
  categories: "/categories",
  category: (categoryId: string) => `/categories/${categoryId}`,
  adjustments: "/adjustments",
} as const;
