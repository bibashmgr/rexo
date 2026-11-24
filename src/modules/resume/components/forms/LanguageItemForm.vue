<script setup lang="ts">
import type { Language } from "../../types/language";
import { languageFormSchema } from "../../schemas/language-form-schema";
import { useSyncedForm } from "../../composables/useSyncedForm";
import { useResumeStore } from "../../stores/useResumeStore";
import TextField from "./TextField.vue";
import SelectField from "./SelectField.vue";
import { PROFICIENCY_OPTIONS } from "../../constants/select-options";

const props = defineProps<{ item: Language }>();
const store = useResumeStore();
useSyncedForm(languageFormSchema, props.item, (values) =>
  store.updateItem("languages", props.item.id, values),
);
</script>

<template>
  <form class="flex flex-col gap-4 pb-2" @submit.prevent>
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <TextField name="name" label="Language" placeholder="e.g. Nepali" />
      <SelectField name="proficiency" label="Proficiency" :options="PROFICIENCY_OPTIONS" />
    </div>
  </form>
</template>
