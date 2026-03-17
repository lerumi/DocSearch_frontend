export const ROUTES = {
  HOME: "/MainPage",
  QUERY: "/Query",
  DOCUMENTS: "/documents",
  UPLOAD: "/upload"
};
export type RouteKeyType = keyof typeof ROUTES;
export const ROUTE_LABELS: {[key in RouteKeyType]: string} = {
  HOME: "Главная",
  QUERY: "Теги",
  OBJECTS: "Объекты",
  TAG: "Тег"
};