<script setup lang="ts">
import { RouterView } from "vue-router";
import MarketingHeader from "./MarketingHeader.vue";
import MarketingFooter from "./MarketingFooter.vue";
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <MarketingHeader />
    <div class="flex-1">
      <RouterView />
    </div>
    <MarketingFooter />
  </div>
</template>
