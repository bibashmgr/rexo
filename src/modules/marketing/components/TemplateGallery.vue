<script setup lang="ts">
import { useRouter } from "vue-router";

import { Button } from "@/shared/components/button";
import TemplateThumbnail from "@/modules/resume/components/TemplateThumbnail.vue";
import { RESUME_TEMPLATES } from "@/modules/resume/constants/templates";
import { useResumeStore } from "@/modules/resume/stores/useResumeStore";
import { SAMPLE_RESUME } from "@/modules/resume/constants/sample-resume";

const router = useRouter();
const store = useResumeStore();

function useTemplate(templateId: string) {
  store.updateSettings({ templateId });
  store.setActiveTab("personal");
  router.push("/editor");
}
</script>

<template>
  <ul class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
    <li v-for="template in RESUME_TEMPLATES" :key="template.id" class="flex flex-col gap-4">
      <div class="overflow-hidden rounded-lg border shadow-md">
        <TemplateThumbnail :resume="SAMPLE_RESUME" :template-id="template.id" />
      </div>
      <div class="flex items-start justify-between gap-4">
        <div>
          <h3 class="font-semibold">{{ template.name }}</h3>
          <p class="text-sm text-muted-foreground">{{ template.description }}</p>
        </div>
        <Button size="sm" class="shrink-0 rounded-full" @click="useTemplate(template.id)">
          Use this
        </Button>
      </div>
    </li>
  </ul>
</template>
