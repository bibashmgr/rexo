<script setup lang="ts">
import { RouterLink } from "vue-router";

import logo from "@/assets/logo.png";
import { Button } from "@/shared/components/button";
import { headerNavigationItems } from "../constants/header-navigation-items";
</script>

<template>
  <header class="px-6">
    <nav class="container mx-auto flex h-16 w-full flex-row items-center justify-between gap-4">
      <RouterLink to="/" class="flex items-center gap-2 text-xl font-bold">
        <img :src="logo" alt="" class="size-7 object-contain" />
        REXO
      </RouterLink>

      <ul class="flex flex-row items-center gap-4 sm:gap-6">
        <li
          v-for="item in headerNavigationItems"
          :key="item.title"
          class="hidden text-sm underline-offset-2 hover:underline sm:block"
        >
          <RouterLink :to="item.path">{{ item.title }}</RouterLink>
        </li>
        <li>
          <Button as-child class="rounded-full">
            <RouterLink to="/editor">Build my resume</RouterLink>
          </Button>
        </li>
      </ul>
    </nav>
  </header>
</template>
