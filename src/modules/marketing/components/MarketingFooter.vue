<script setup lang="ts">
import { RouterLink } from "vue-router";
import { footerNavigationItems } from "../constants/footer-navigation-items";
</script>

<template>
  <footer class="border-t px-6">
    <div
      class="container mx-auto flex w-full flex-col items-center justify-between gap-3 py-6 sm:h-20 sm:flex-row sm:py-0"
    >
      <p class="text-sm">&copy; 2026 REXO</p>

      <ul class="flex flex-row items-center gap-6">
        <li
          v-for="item in footerNavigationItems"
          :key="item.title"
          class="text-sm underline-offset-2 hover:underline"
        >
          <RouterLink :to="item.path">{{ item.title }}</RouterLink>
        </li>
      </ul>
    </div>
  </footer>
</template>
