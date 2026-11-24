<script setup lang="ts">
defineProps<{ bullets: string[] }>();
</script>

<template>
  <ul v-if="bullets.length" class="mt-[0.3em] flex flex-col gap-[0.15em]">
    <li v-for="(bullet, index) in bullets" :key="index" class="flex gap-[0.5em]">
      <span aria-hidden="true">•</span>
      <span class="whitespace-pre-wrap">{{ bullet }}</span>
    </li>
  </ul>
</template>
