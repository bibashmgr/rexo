<script setup lang="ts">
import { RouterLink } from "vue-router";

import { Button } from "@/shared/components/button";
</script>

<template>
  <section class="px-6 py-20">
    <div class="container mx-auto">
      <div
        class="flex flex-col items-center gap-4 rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground"
      >
        <h2 class="text-3xl font-bold sm:text-4xl max-w-xl">
          Your next role starts with a great first impression.
        </h2>
        <p class="max-w-lg opacity-90">
          Build your resume today. It takes minutes, and downloading is always free.
        </p>
        <Button as-child size="lg" variant="secondary" class="rounded-full">
          <RouterLink to="/editor">Build my resume</RouterLink>
        </Button>
      </div>
    </div>
  </section>
</template>
