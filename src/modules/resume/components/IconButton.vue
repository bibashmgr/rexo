<script setup lang="ts">
import { Button } from "@/shared/components/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/components/tooltip";

defineProps<{ label: string; disabled?: boolean; class?: string }>();
const emit = defineEmits<{ click: [event: MouseEvent] }>();
</script>

<template>
  <Tooltip>
    <TooltipTrigger as-child>
      <Button
        type="button"
        size="icon-xs"
        variant="outline"
        :class="['rounded-full', $props.class]"
        :disabled="disabled"
        :aria-label="label"
        @click="emit('click', $event)"
      >
        <slot />
      </Button>
    </TooltipTrigger>
    <TooltipContent>{{ label }}</TooltipContent>
  </Tooltip>
</template>
