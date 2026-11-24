<script setup lang="ts">
import { useId } from "vue";
import { Field as VeeField } from "vee-validate";

import { Field, FieldError, FieldLabel } from "@/shared/components/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/select";

defineProps<{
  name: string;
  label: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}>();

const id = useId();
</script>

<template>
  <VeeField v-slot="{ componentField, errors }" :name="name">
    <Field :data-invalid="!!errors.length" class="gap-2">
      <FieldLabel :for="id">{{ label }}</FieldLabel>
      <Select v-bind="componentField">
        <SelectTrigger :id="id" class="w-full" :aria-invalid="!!errors.length">
          <SelectValue :placeholder="placeholder ?? 'Select'" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem v-for="option in options" :key="option.value" :value="option.value">
            {{ option.label }}
          </SelectItem>
        </SelectContent>
      </Select>
      <FieldError v-if="errors.length" :errors="errors" />
    </Field>
  </VeeField>
</template>
