<script setup lang="ts">
import { useId } from "vue";
import { Field as VeeField } from "vee-validate";

import { Checkbox } from "@/shared/components/checkbox";
import { Field, FieldLabel } from "@/shared/components/field";

defineProps<{ name: string; label: string }>();

const id = useId();
</script>

<template>
  <VeeField v-slot="{ value, handleChange }" :name="name">
    <Field orientation="horizontal" class="gap-2">
      <Checkbox :id="id" :model-value="!!value" @update:model-value="handleChange" />
      <FieldLabel :for="id" class="font-normal">{{ label }}</FieldLabel>
    </Field>
  </VeeField>
</template>
