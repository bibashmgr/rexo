<script setup lang="ts">
import type { Award } from "../../types/award";
import { awardFormSchema } from "../../schemas/award-form-schema";
import { useSyncedForm } from "../../composables/useSyncedForm";
import { useResumeStore } from "../../stores/useResumeStore";
import TextField from "./TextField.vue";

const props = defineProps<{ item: Award }>();
const store = useResumeStore();
useSyncedForm(awardFormSchema, props.item, (values) =>
  store.updateItem("awards", props.item.id, values),
);
</script>

<template>
  <form class="flex flex-col gap-4 pb-2" @submit.prevent>
    <TextField name="title" label="Award" placeholder="e.g. Best Final Year Project" />
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <TextField name="issuer" label="Issued by" placeholder="e.g. Pulchowk Campus" />
      <TextField name="issueDate" label="Date" type="month" />
    </div>
    <TextField name="description" label="Description" multiline placeholder="What it was for" />
  </form>
</template>
