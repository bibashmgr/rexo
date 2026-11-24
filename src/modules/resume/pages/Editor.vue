<script setup lang="ts">
import { computed, type Component } from "vue";
import { storeToRefs } from "pinia";

import EditorLayout from "../components/EditorLayout.vue";
import PersonalSection from "../components/sections/PersonalSection.vue";
import EducationSection from "../components/sections/EducationSection.vue";
import ExperienceSection from "../components/sections/ExperienceSection.vue";
import ProjectsSection from "../components/sections/ProjectsSection.vue";
import SkillsSection from "../components/sections/SkillsSection.vue";
import LanguagesSection from "../components/sections/LanguagesSection.vue";
import CertificationsSection from "../components/sections/CertificationsSection.vue";
import AwardsSection from "../components/sections/AwardsSection.vue";
import TemplatesSection from "../components/sections/TemplatesSection.vue";
import SettingsSection from "../components/sections/SettingsSection.vue";
import { useResumeStore } from "../stores/useResumeStore";
import type { EditorTab } from "../constants/editor-sections";

const TAB_COMPONENTS: Record<EditorTab, Component> = {
  personal: PersonalSection,
  education: EducationSection,
  experience: ExperienceSection,
  projects: ProjectsSection,
  skillGroups: SkillsSection,
  languages: LanguagesSection,
  certifications: CertificationsSection,
  awards: AwardsSection,
  templates: TemplatesSection,
  settings: SettingsSection,
};

const { activeTab, revision } = storeToRefs(useResumeStore());
const activeComponent = computed(() => TAB_COMPONENTS[activeTab.value] ?? PersonalSection);
</script>

<template>
  <EditorLayout>
    <div class="min-w-0 rounded-lg border border-sidebar-border bg-sidebar p-4 shadow-sm">
      <!-- Remount on tab change and after reset/import so forms pick up fresh values. -->
      <component :is="activeComponent" :key="`${activeTab}-${revision}`" />
    </div>
  </EditorLayout>
</template>
