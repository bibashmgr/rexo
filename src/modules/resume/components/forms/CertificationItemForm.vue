<script setup lang="ts">
import type { Certification } from "../../types/certificate";
import { certificationFormSchema } from "../../schemas/certification-form-schema";
import { useSyncedForm } from "../../composables/useSyncedForm";
import { useResumeStore } from "../../stores/useResumeStore";
import TextField from "./TextField.vue";

const props = defineProps<{ item: Certification }>();
const store = useResumeStore();
useSyncedForm(certificationFormSchema, props.item, (values) =>
  store.updateItem("certifications", props.item.id, values),
);
</script>

<template>
  <form class="flex flex-col gap-4 pb-2" @submit.prevent>
    <TextField name="name" label="Certification" placeholder="e.g. Certified Web Developer" />
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <TextField name="issuer" label="Issuer" placeholder="e.g. Kathmandu University" />
      <TextField name="issueDate" label="Issue date" type="month" />
    </div>
    <TextField
      name="credentialUrl"
      label="Credential URL"
      type="url"
      placeholder="https://…"
    />
  </form>
</template>
