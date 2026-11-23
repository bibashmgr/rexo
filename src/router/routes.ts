import type { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "marketing-layout",
    component: () => import("@/modules/marketing/components/MarketingLayout.vue"),
    children: [
      {
        path: "",
        name: "landing",
        component: import("@/modules/marketing/pages/Landing.vue"),
      },
    ],
  },
  {
    path: "/editor",
    name: "editor",
    component: import("@/modules/resume/pages/Editor.vue"),
  },
];

export default routes;
