<script setup lang="ts">
import TextField from "./TextField.vue";
import CheckboxField from "./CheckboxField.vue";

/** Start/end month inputs, plus an optional "ongoing" checkbox that disables the end date. */
defineProps<{ ongoingName?: string; ongoingLabel?: string; ongoing?: boolean }>();
</script>

<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
    <TextField name="startDate" label="Start date" type="month" />
    <TextField
      name="endDate"
      label="End date"
      type="month"
      :disabled="ongoing"
      :description="ongoing ? 'Shown as “Present”' : ''"
    />
  </div>
  <CheckboxField v-if="ongoingName && ongoingLabel" :name="ongoingName" :label="ongoingLabel" />
</template>
