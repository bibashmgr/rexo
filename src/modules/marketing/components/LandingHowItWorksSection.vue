<script setup lang="ts">
import { DownloadIcon, LayoutTemplateIcon, PencilLineIcon } from "@lucide/vue";

const steps = [
  {
    icon: LayoutTemplateIcon,
    title: "Pick a template",
    text: "Start with Classic, Modern or Minimal. Change your mind later and nothing is lost.",
  },
  {
    icon: PencilLineIcon,
    title: "Fill in your details",
    text: "Work through each section and watch the preview update as you type. Progress saves in your browser.",
  },
  {
    icon: DownloadIcon,
    title: "Download your PDF",
    text: "Get a print-ready A4 or US Letter PDF in one click. No account, no watermark, no fee.",
  },
];
</script>

<template>
  <section id="how-it-works" class="scroll-mt-4 px-6 py-20">
    <div class="container mx-auto flex flex-col gap-12">
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="text-3xl font-bold sm:text-4xl">How it works</h2>
        <p class="mt-3 text-muted-foreground">
          Three steps. A few minutes. One resume you're proud of.
        </p>
      </div>

      <ol class="grid grid-cols-1 gap-6 md:grid-cols-3">
        <li
          v-for="(step, index) in steps"
          :key="step.title"
          class="flex flex-col gap-3 rounded-xl border bg-card p-6 shadow-sm"
        >
          <div class="flex items-center gap-3">
            <span
              class="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary"
            >
              <component :is="step.icon" class="size-5" />
            </span>
            <span class="text-sm font-medium text-muted-foreground">Step {{ index + 1 }}</span>
          </div>
          <h3 class="text-lg font-semibold">{{ step.title }}</h3>
          <p class="text-sm text-muted-foreground">{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
