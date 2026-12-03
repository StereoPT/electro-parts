export const ROUTES = {
  home: "/",
  components: "/components",
  component: (componentId: string) => `/components/${componentId}`,
  categories: "/categories",
  adjustments: "/adjustments",
} as const;
