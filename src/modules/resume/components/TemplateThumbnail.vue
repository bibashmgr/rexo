<script setup lang="ts">
import { computed, useTemplateRef } from "vue";
import { useElementSize } from "@vueuse/core";

import type { Resume } from "../types/resume";
import { PAGE_SIZES } from "../constants/page-sizes";
import ResumePage from "./ResumePage.vue";

const props = defineProps<{ resume: Resume; templateId: string }>();

const frame = useTemplateRef<HTMLElement>("frame");
const { width } = useElementSize(frame);

const pageSize = computed(() => PAGE_SIZES[props.resume.settings.pageSize]);
const scale = computed(() => (width.value || 240) / pageSize.value.width);
</script>

<template>
  <div
    ref="frame"
    class="relative w-full overflow-hidden bg-white"
    :style="{ aspectRatio: `${pageSize.width} / ${pageSize.height}` }"
    aria-hidden="true"
  >
    <div
      class="pointer-events-none absolute top-0 left-0 origin-top-left select-none"
      :style="{ transform: `scale(${scale})` }"
    >
      <ResumePage :resume="resume" :template-id="templateId" />
    </div>
  </div>
</template>
