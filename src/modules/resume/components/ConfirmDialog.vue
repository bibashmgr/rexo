<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/components/alert-dialog";
import { Button } from "@/shared/components/button";

const open = defineModel<boolean>("open", { required: true });

withDefaults(
  defineProps<{ title: string; description: string; confirmLabel?: string }>(),
  { confirmLabel: "Confirm" },
);

const emit = defineEmits<{ confirm: [] }>();

/**
 * Confirm first, then close. (reka's AlertDialogAction closes the dialog before a click
 * handler on it runs, so callers that clear state on close would see it already gone.)
 */
function confirm() {
  emit("confirm");
  open.value = false;
}
</script>

<template>
  <AlertDialog v-model:open="open">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>{{ title }}</AlertDialogTitle>
        <AlertDialogDescription>{{ description }}</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <Button type="button" variant="destructive" @click="confirm">
          {{ confirmLabel }}
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
