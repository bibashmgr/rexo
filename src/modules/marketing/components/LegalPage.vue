<script setup lang="ts">
defineProps<{ title: string; updated: string }>();
</script>

<template>
  <main class="px-6 py-12">
    <article
      class="mx-auto flex max-w-2xl flex-col gap-4 text-sm leading-relaxed [&_h2]:mt-4 [&_h2]:text-lg [&_h2]:font-semibold [&_ul]:list-disc [&_ul]:pl-5"
    >
      <h1 class="text-3xl font-bold">{{ title }}</h1>
      <p class="text-muted-foreground">Last updated: {{ updated }}</p>
      <slot />
    </article>
  </main>
</template>
