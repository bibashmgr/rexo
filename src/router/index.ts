import { createRouter, createWebHistory } from "vue-router";

import routes from "./routes";

const APP_NAME = "REXO – Free Resume Builder";

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: "smooth", top: 16 };
    return { top: 0 };
  },
});

router.afterEach((to) => {
  const title = to.meta.title as string | undefined;
  document.title = title ? `${title} · REXO` : APP_NAME;
});

export default router;
