<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue";
import { storeToRefs } from "pinia";
import { useElementSize } from "@vueuse/core";

import ResumePage from "./ResumePage.vue";
import { useResumeStore } from "../stores/useResumeStore";
import { PAGE_SIZES } from "../constants/page-sizes";
import { paginate } from "../utils/paginate";
import { previewPageElement } from "../composables/usePreviewPage";

const { resume } = storeToRefs(useResumeStore());

const container = useTemplateRef<HTMLElement>("container");
const page = useTemplateRef<InstanceType<typeof ResumePage>>("page");
const { width: containerWidth } = useElementSize(container);

const pageSize = computed(() => PAGE_SIZES[resume.value.settings.pageSize]);
const pageCount = ref(1);
const scale = computed(() =>
  containerWidth.value ? Math.min(1, (containerWidth.value - 32) / pageSize.value.width) : 0.5,
);

async function repaginate() {
  await nextTick();
  const root = page.value?.root;
  if (!root) return;
  pageCount.value = paginate(root, pageSize.value.height);
}

watch(resume, repaginate, { deep: true, flush: "post" });

onMounted(async () => {
  previewPageElement.value = page.value?.root ?? null;
  await repaginate();
  // Web fonts change text metrics; paginate again once they are in.
  await document.fonts.ready;
  await repaginate();
});

onBeforeUnmount(() => {
  previewPageElement.value = null;
});
</script>

<template>
  <section
    ref="container"
    aria-label="Resume preview"
    class="rounded-lg border border-sidebar-border bg-muted/60 p-4 md:sticky md:top-2 md:h-[calc(100dvh-5.5rem)] md:overflow-y-auto"
  >
    <div
      class="relative mx-auto"
      :style="{
        width: `${pageSize.width * scale}px`,
        height: `${pageSize.height * pageCount * scale}px`,
      }"
    >
      <div
        class="absolute top-0 left-0 origin-top-left shadow-lg"
        :style="{ transform: `scale(${scale})` }"
      >
        <ResumePage ref="page" :resume="resume" :pages="pageCount" />
      </div>

      <!-- Page break guides; outside the page element so they never end up in the PDF. -->
      <div
        v-for="index in pageCount - 1"
        :key="index"
        class="pointer-events-none absolute inset-x-0 border-t-2 border-dashed border-primary/40"
        :style="{ top: `${pageSize.height * index * scale}px` }"
      >
        <span
          class="absolute right-1 -translate-y-full rounded-t bg-primary/80 px-1.5 text-[10px] font-medium text-primary-foreground"
        >
          Page {{ index + 1 }}
        </span>
      </div>
    </div>
  </section>
</template>
