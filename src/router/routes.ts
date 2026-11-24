import type { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    component: () => import("@/modules/marketing/components/MarketingLayout.vue"),
    children: [
      {
        path: "",
        name: "landing",
        component: () => import("@/modules/marketing/pages/Landing.vue"),
      },
      {
        path: "templates",
        name: "templates",
        component: () => import("@/modules/marketing/pages/Templates.vue"),
        meta: { title: "Resume templates" },
      },
      {
        path: "privacy-policy",
        name: "privacy-policy",
        component: () => import("@/modules/marketing/pages/PrivacyPolicy.vue"),
        meta: { title: "Privacy policy" },
      },
      {
        path: "terms-of-service",
        name: "terms-of-service",
        component: () => import("@/modules/marketing/pages/TermsOfService.vue"),
        meta: { title: "Terms of service" },
      },
    ],
  },
  {
    path: "/editor",
    name: "editor",
    component: () => import("@/modules/resume/pages/Editor.vue"),
    meta: { title: "Editor" },
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/",
  },
];

export default routes;
