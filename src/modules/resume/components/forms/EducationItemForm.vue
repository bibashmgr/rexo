<script setup lang="ts">
import type { Education } from "../../types/education";
import { educationFormSchema } from "../../schemas/education-form-schema";
import { useSyncedForm } from "../../composables/useSyncedForm";
import { useResumeStore } from "../../stores/useResumeStore";
import TextField from "./TextField.vue";
import DateRangeFields from "./DateRangeFields.vue";

const props = defineProps<{ item: Education }>();
const store = useResumeStore();
const form = useSyncedForm(educationFormSchema, props.item, (values) =>
  store.updateItem("education", props.item.id, values),
);
</script>

<template>
  <form class="flex flex-col gap-4 pb-2" @submit.prevent>
    <TextField name="institution" label="Institution" placeholder="e.g. Tribhuvan University" />
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <TextField name="degree" label="Degree" placeholder="e.g. Bachelor of Engineering" />
      <TextField
        name="fieldOfStudy"
        label="Field of study"
        placeholder="e.g. Computer Engineering"
      />
    </div>
    <DateRangeFields
      ongoing-name="currentlyStudying"
      ongoing-label="I currently study here"
      :ongoing="form.values.currentlyStudying"
    />
    <TextField name="grade" label="Grade" placeholder="e.g. 3.6 CGPA, Distinction" />
    <TextField
      name="description"
      label="Description"
      multiline
      placeholder="Relevant coursework, thesis, activities…"
      description="One point per line. They show as bullet points."
    />
  </form>
</template>
