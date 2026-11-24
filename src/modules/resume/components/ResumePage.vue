<script setup lang="ts">
import { computed, useTemplateRef } from "vue";

import type { Resume } from "../types/resume";
import { getTemplate } from "../constants/templates";
import { PAGE_SIZES } from "../constants/page-sizes";

const props = withDefaults(
  defineProps<{
    resume: Resume;
    /** Overrides resume.settings.templateId, e.g. for template thumbnails. */
    templateId?: string;
    /** Stretch the page to this many pages so the last one is filled to the bottom. */
    pages?: number;
  }>(),
  { templateId: undefined, pages: 1 },
);

const SERIF_FONTS = ["Merriweather", "Lora"];

const template = computed(() => getTemplate(props.templateId ?? props.resume.settings.templateId));
const pageSize = computed(() => PAGE_SIZES[props.resume.settings.pageSize]);

const pageStyle = computed(() => {
  const { fontFamily, fontSize, primaryColor } = props.resume.settings;
  const fallback = SERIF_FONTS.includes(fontFamily) ? "Georgia, serif" : "Arial, sans-serif";
  return {
    width: `${pageSize.value.width}px`,
    minHeight: `${pageSize.value.height * props.pages}px`,
    fontFamily: `"${fontFamily}", ${fallback}`,
    fontSize: `${fontSize}px`,
    "--resume-primary": primaryColor,
  };
});

const root = useTemplateRef<HTMLElement>("root");
defineExpose({ root });
</script>

<template>
  <div
    ref="root"
    data-resume-page
    class="relative overflow-hidden bg-white text-left text-[#111827] antialiased"
    :style="pageStyle"
  >
    <component :is="template.component" :resume="resume" />
  </div>
</template>
