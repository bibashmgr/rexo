<script setup lang="ts">
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { ArrowLeftIcon, ArrowRightIcon } from "@lucide/vue";

import { Button } from "@/shared/components/button";
import { useResumeStore } from "../stores/useResumeStore";
import type { EditorTab } from "../constants/editor-sections";

const store = useResumeStore();
const { resume, activeTab } = storeToRefs(store);

/** Sections in the user's order, then the templates and settings tabs. */
const tabs = computed<EditorTab[]>(() => [
  ...resume.value.settings.sectionOrder,
  "templates",
  "settings",
]);
const index = computed(() => tabs.value.indexOf(activeTab.value));
const previous = computed(() => tabs.value[index.value - 1]);
const next = computed(() => tabs.value[index.value + 1]);
</script>

<template>
  <div class="flex flex-row items-center justify-between gap-2 border-t pt-4">
    <Button
      type="button"
      variant="outline"
      :disabled="!previous"
      @click="previous && store.setActiveTab(previous)"
    >
      <ArrowLeftIcon />
      Back
    </Button>
    <Button v-if="next" type="button" @click="store.setActiveTab(next)">
      Continue
      <ArrowRightIcon />
    </Button>
  </div>
</template>
