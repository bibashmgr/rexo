<script setup lang="ts">
import { computed, ref } from "vue";
import { ArrowDownIcon, ArrowUpIcon, EyeIcon, EyeOffIcon, RefreshCcwIcon } from "@lucide/vue";

import IconButton from "./IconButton.vue";
import ConfirmDialog from "./ConfirmDialog.vue";
import { useResumeStore } from "../stores/useResumeStore";
import type { SectionKey } from "../constants/editor-sections";

const props = defineProps<{ sectionKey: SectionKey; title: string; description: string }>();

const store = useResumeStore();
const confirmReset = ref(false);

const isPersonal = computed(() => props.sectionKey === "personal");
const visible = computed(() => store.isSectionVisible(props.sectionKey));
</script>

<template>
  <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
    <div>
      <h2 class="text-xl font-bold">{{ title }}</h2>
      <p class="text-sm text-muted-foreground">{{ description }}</p>
    </div>

    <div class="flex h-9 w-fit shrink-0 items-center gap-1 rounded-full border bg-muted p-1.5">
      <IconButton label="Reset section" @click="confirmReset = true">
        <RefreshCcwIcon />
      </IconButton>
      <IconButton
        label="Move up"
        :disabled="!store.canMoveSection(sectionKey, -1)"
        @click="store.moveSection(sectionKey, -1)"
      >
        <ArrowUpIcon />
      </IconButton>
      <IconButton
        label="Move down"
        :disabled="!store.canMoveSection(sectionKey, 1)"
        @click="store.moveSection(sectionKey, 1)"
      >
        <ArrowDownIcon />
      </IconButton>
      <IconButton
        :label="visible ? 'Hide section' : 'Show section'"
        :disabled="isPersonal"
        @click="store.toggleSectionVisibility(sectionKey)"
      >
        <EyeIcon v-if="visible" />
        <EyeOffIcon v-else />
      </IconButton>
    </div>

    <ConfirmDialog
      v-model:open="confirmReset"
      :title="`Reset ${title}?`"
      description="Everything you entered in this section will be cleared. This can't be undone."
      confirm-label="Reset section"
      @confirm="store.resetSection(sectionKey)"
    />
  </div>
</template>
