<script setup lang="ts">
import { useId } from "vue";
import { Field as VeeField } from "vee-validate";

import { Field, FieldDescription, FieldError, FieldLabel } from "@/shared/components/field";
import { Input } from "@/shared/components/input";
import { Textarea } from "@/shared/components/textarea";

withDefaults(
  defineProps<{
    name: string;
    label: string;
    placeholder?: string;
    type?: string;
    multiline?: boolean;
    disabled?: boolean;
    description?: string;
  }>(),
  { placeholder: "", type: "text", description: "" },
);

const id = useId();
</script>

<template>
  <VeeField v-slot="{ componentField, errors }" :name="name">
    <Field :data-invalid="!!errors.length" class="gap-2">
      <FieldLabel :for="id">{{ label }}</FieldLabel>
      <Textarea
        v-if="multiline"
        :id="id"
        v-bind="componentField"
        :placeholder="placeholder"
        :disabled="disabled"
        :aria-invalid="!!errors.length"
        class="min-h-28"
      />
      <Input
        v-else
        :id="id"
        v-bind="componentField"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        autocomplete="off"
        :aria-invalid="!!errors.length"
      />
      <FieldDescription v-if="description">{{ description }}</FieldDescription>
      <FieldError v-if="errors.length" :errors="errors" />
    </Field>
  </VeeField>
</template>
