<script setup lang="ts">
import TemplateGallery from "../components/TemplateGallery.vue";
</script>

<template>
  <main class="px-6 py-12">
    <div class="container mx-auto flex flex-col gap-10">
      <div class="max-w-2xl">
        <h1 class="text-4xl font-bold">Resume templates</h1>
        <p class="mt-3 text-muted-foreground">
          Every template is free and works with A4 or US Letter. Pick one to start; you can switch
          in the editor at any time.
        </p>
      </div>
      <TemplateGallery />
    </div>
  </main>
</template>
