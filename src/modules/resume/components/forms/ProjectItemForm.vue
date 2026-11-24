<script setup lang="ts">
import type { Project } from "../../types/project";
import { projectFormSchema } from "../../schemas/project-form-schema";
import { useSyncedForm } from "../../composables/useSyncedForm";
import { useResumeStore } from "../../stores/useResumeStore";
import TextField from "./TextField.vue";
import DateRangeFields from "./DateRangeFields.vue";

const props = defineProps<{ item: Project }>();
const store = useResumeStore();
useSyncedForm(projectFormSchema, props.item, (values) =>
  store.updateItem("projects", props.item.id, values),
);
</script>

<template>
  <form class="flex flex-col gap-4 pb-2" @submit.prevent>
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <TextField name="name" label="Project name" placeholder="e.g. Hamro Bazaar app" />
      <TextField name="role" label="Role" placeholder="e.g. Creator, Maintainer" />
    </div>
    <TextField
      name="url"
      label="Link"
      type="url"
      placeholder="https://github.com/ramshah/project"
    />
    <DateRangeFields />
    <TextField
      name="description"
      label="Description"
      multiline
      placeholder="What it does, the stack, the impact…"
      description="One point per line. They show as bullet points."
    />
  </form>
</template>
