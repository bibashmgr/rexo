<script setup lang="ts">
import { RouterView } from "vue-router";
import "vue-sonner/style.css";

import { Toaster } from "@/shared/components/sonner";
import { TooltipProvider } from "@/shared/components/tooltip";
</script>

<template>
  <TooltipProvider :delay-duration="300">
    <RouterView />
  </TooltipProvider>
  <Toaster position="bottom-right" rich-colors />
</template>
