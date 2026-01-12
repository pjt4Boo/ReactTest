export type RouteConfig = {
  title: string;
  hideHeader?: boolean;
  showBack?: boolean;
};

export const routeConfig: Record<string, RouteConfig> = {
  "/": {
    title: "Home",
    showBack: false,
    hideHeader: false,
  },
  "/login": {
    title: "Login",
    hideHeader: true,
  },
  "/register": {
    title: "Register",
    hideHeader: true,
  },
  "/dashboard": {
    title: "Dashboard",
    showBack: false,
  },
};
