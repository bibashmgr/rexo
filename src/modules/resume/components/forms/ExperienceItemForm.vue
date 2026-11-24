<script setup lang="ts">
import type { Experience } from "../../types/experience";
import { experienceFormSchema } from "../../schemas/experience-form-schema";
import { useSyncedForm } from "../../composables/useSyncedForm";
import { useResumeStore } from "../../stores/useResumeStore";
import TextField from "./TextField.vue";
import DateRangeFields from "./DateRangeFields.vue";

const props = defineProps<{ item: Experience }>();
const store = useResumeStore();
const form = useSyncedForm(experienceFormSchema, props.item, (values) =>
  store.updateItem("experience", props.item.id, values),
);
</script>

<template>
  <form class="flex flex-col gap-4 pb-2" @submit.prevent>
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <TextField name="position" label="Position" placeholder="e.g. Software Engineer" />
      <TextField name="company" label="Company" placeholder="e.g. Himalayan Tech Pvt. Ltd." />
    </div>
    <TextField
      name="employmentType"
      label="Employment type"
      placeholder="e.g. Full-time, Contract, Remote"
    />
    <DateRangeFields
      ongoing-name="currentlyWorking"
      ongoing-label="I currently work here"
      :ongoing="form.values.currentlyWorking"
    />
    <TextField
      name="description"
      label="Description"
      multiline
      placeholder="Led the migration to…&#10;Cut page load time by 40%…"
      description="One point per line. They show as bullet points."
    />
  </form>
</template>
