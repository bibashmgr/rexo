<script setup lang="ts">
import { computed, useId } from "vue";
import { storeToRefs } from "pinia";
import { CheckIcon } from "@lucide/vue";

import EditorSectionNav from "../EditorSectionNav.vue";
import { useResumeStore } from "../../stores/useResumeStore";
import {
  FONT_FAMILIES,
  FONT_SIZE_RANGE,
  PRIMARY_COLOR_PRESETS,
} from "../../constants/settings-options";
import type { PageSize } from "../../types/settings";
import { readableTextColor } from "../../utils/color";
import { Field, FieldDescription, FieldLabel, FieldGroup } from "@/shared/components/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/select";
import { Slider } from "@/shared/components/slider";
import { ToggleGroup, ToggleGroupItem } from "@/shared/components/toggle-group";

const store = useResumeStore();
const { resume } = storeToRefs(store);
const settings = computed(() => resume.value.settings);

const ids = { font: useId(), size: useId(), color: useId(), page: useId() };

const fontSize = computed({
  get: () => [settings.value.fontSize],
  set: (value: number[] | undefined) => {
    if (value?.[0] !== undefined) store.updateSettings({ fontSize: value[0] });
  },
});

function setPageSize(value: unknown) {
  if (value === "A4" || value === "Letter") store.updateSettings({ pageSize: value as PageSize });
}
</script>

<template>
  <section class="flex flex-col gap-6">
    <div>
      <h2 class="text-xl font-bold">Settings</h2>
      <p class="text-sm text-muted-foreground">Fine-tune how your resume looks on the page.</p>
    </div>

    <FieldGroup class="gap-6">
      <Field class="gap-2">
        <FieldLabel :for="ids.font">Font</FieldLabel>
        <Select
          :model-value="settings.fontFamily"
          @update:model-value="(value) => store.updateSettings({ fontFamily: String(value) })"
        >
          <SelectTrigger :id="ids.font" class="w-full sm:w-64">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem v-for="font in FONT_FAMILIES" :key="font" :value="font">
              <span :style="{ fontFamily: font }">{{ font }}</span>
            </SelectItem>
          </SelectContent>
        </Select>
      </Field>

      <Field class="gap-3">
        <div class="flex items-center justify-between">
          <FieldLabel :for="ids.size">Font size</FieldLabel>
          <span class="text-sm tabular-nums text-muted-foreground">{{ settings.fontSize }}px</span>
        </div>
        <Slider
          :id="ids.size"
          v-model="fontSize"
          :min="FONT_SIZE_RANGE.min"
          :max="FONT_SIZE_RANGE.max"
          :step="0.5"
          class="sm:w-64"
        />
      </Field>

      <Field class="gap-2">
        <FieldLabel :for="ids.color">Accent color</FieldLabel>
        <div class="flex flex-wrap items-center gap-2">
          <button
            v-for="color in PRIMARY_COLOR_PRESETS"
            :key="color"
            type="button"
            class="flex size-8 items-center justify-center rounded-full border shadow-xs outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            :style="{ backgroundColor: color, color: readableTextColor(color) }"
            :aria-label="`Use ${color}`"
            :aria-pressed="settings.primaryColor.toLowerCase() === color"
            @click="store.updateSettings({ primaryColor: color })"
          >
            <CheckIcon v-if="settings.primaryColor.toLowerCase() === color" class="size-4" />
          </button>
          <label
            class="relative flex h-8 cursor-pointer items-center gap-2 rounded-full border px-3 text-sm shadow-xs"
          >
            <span
              class="size-4 rounded-full border"
              :style="{ backgroundColor: settings.primaryColor }"
            />
            Custom
            <input
              :id="ids.color"
              type="color"
              class="absolute inset-0 cursor-pointer opacity-0"
              :value="settings.primaryColor"
              @input="
                store.updateSettings({ primaryColor: ($event.target as HTMLInputElement).value })
              "
            />
          </label>
        </div>
        <FieldDescription>Used for your name, headings and accents.</FieldDescription>
      </Field>

      <Field class="gap-2">
        <FieldLabel :for="ids.page">Page size</FieldLabel>
        <ToggleGroup
          :id="ids.page"
          type="single"
          variant="outline"
          class="w-fit"
          :model-value="settings.pageSize"
          @update:model-value="setPageSize"
        >
          <ToggleGroupItem value="A4" class="px-4">A4</ToggleGroupItem>
          <ToggleGroupItem value="Letter" class="px-4">US Letter</ToggleGroupItem>
        </ToggleGroup>
        <FieldDescription>A4 for most countries, US Letter for the US and Canada.</FieldDescription>
      </Field>
    </FieldGroup>

    <EditorSectionNav />
  </section>
</template>
