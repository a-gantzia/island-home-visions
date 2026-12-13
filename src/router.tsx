import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () =>
  createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    // Lets the site live under a sub-path such as /island-home-visions/ on GitHub Pages.
    basepath: import.meta.env.BASE_URL,
  });
