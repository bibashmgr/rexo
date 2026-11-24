<script setup lang="ts">
import TemplateGallery from "./TemplateGallery.vue";
</script>

<template>
  <section id="templates" class="scroll-mt-4 bg-muted/50 px-6 py-20">
    <div class="container mx-auto flex flex-col gap-10">
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="text-3xl font-bold sm:text-4xl">Templates</h2>
        <p class="mt-3 text-muted-foreground">
          Clean layouts that recruiters can scan in seconds. Switch between them any time without
          retyping a thing.
        </p>
      </div>
      <TemplateGallery />
    </div>
  </section>
</template>
