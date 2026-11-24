<script setup lang="ts">
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { RouterLink } from "vue-router";
import {
  EyeOffIcon,
  GalleryVerticalEndIcon,
  LayoutTemplateIcon,
  SettingsIcon,
} from "@lucide/vue";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/shared/components/sidebar";
import { editorSections, type EditorTab } from "../constants/editor-sections";
import { useResumeStore } from "../stores/useResumeStore";

const store = useResumeStore();
const { resume, activeTab } = storeToRefs(store);
const { isMobile, setOpenMobile } = useSidebar();

/** Sections in the order they appear on the resume. */
const orderedSections = computed(() =>
  resume.value.settings.sectionOrder
    .map((key) => editorSections.find((section) => section.key === key))
    .filter((section) => !!section),
);

function select(tab: EditorTab) {
  store.setActiveTab(tab);
  if (isMobile.value) setOpenMobile(false);
}
</script>

<template>
  <Sidebar variant="floating">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" as-child>
            <RouterLink to="/">
              <div
                class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
              >
                <GalleryVerticalEndIcon class="size-4" />
              </div>
              <div class="grid flex-1 text-left text-sm leading-tight">
                <span class="truncate font-semibold">REXO</span>
                <span class="truncate text-xs text-muted-foreground">Resume editor</span>
              </div>
            </RouterLink>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>

    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Sections</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="section in orderedSections" :key="section.key">
              <SidebarMenuButton
                :class="store.isSectionVisible(section.key) ? '' : 'opacity-60'"
                :is-active="activeTab === section.key"
                @click="select(section.key)"
              >
                <component :is="section.icon" />
                {{ section.title }}
                <EyeOffIcon
                  v-if="!store.isSectionVisible(section.key)"
                  class="ml-auto size-3!"
                  aria-label="Hidden"
                />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>

    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton :is-active="activeTab === 'templates'" @click="select('templates')">
            <LayoutTemplateIcon /> Templates
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton :is-active="activeTab === 'settings'" @click="select('settings')">
            <SettingsIcon /> Settings
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  </Sidebar>
</template>
