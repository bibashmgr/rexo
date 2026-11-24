<script setup lang="ts">
import { storeToRefs } from "pinia";
import { CheckIcon } from "@lucide/vue";

import EditorSectionNav from "../EditorSectionNav.vue";
import TemplateThumbnail from "../TemplateThumbnail.vue";
import { RESUME_TEMPLATES } from "../../constants/templates";
import { useResumeStore } from "../../stores/useResumeStore";

const store = useResumeStore();
const { resume } = storeToRefs(store);
</script>

<template>
  <section class="flex flex-col gap-6">
    <div>
      <h2 class="text-xl font-bold">Templates</h2>
      <p class="text-sm text-muted-foreground">
        Pick a layout. Your content carries over, so you can switch at any time.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <button
        v-for="template in RESUME_TEMPLATES"
        :key="template.id"
        type="button"
        class="group flex flex-col gap-2 rounded-lg text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        :aria-pressed="resume.settings.templateId === template.id"
        @click="store.updateSettings({ templateId: template.id })"
      >
        <div
          :class="[
            'relative overflow-hidden rounded-md border-2 shadow-sm transition-colors',
            resume.settings.templateId === template.id
              ? 'border-primary'
              : 'border-border group-hover:border-muted-foreground/50',
          ]"
        >
          <TemplateThumbnail :resume="resume" :template-id="template.id" />
          <span
            v-if="resume.settings.templateId === template.id"
            class="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground"
          >
            <CheckIcon class="size-4" />
          </span>
        </div>
        <div>
          <p class="text-sm font-semibold">{{ template.name }}</p>
          <p class="text-xs text-muted-foreground">{{ template.description }}</p>
        </div>
      </button>
    </div>

    <EditorSectionNav />
  </section>
</template>
