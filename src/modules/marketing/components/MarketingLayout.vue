<script setup lang="ts">
    import { RouterView } from 'vue-router';
    import MarketingHeader from './MarketingHeader.vue';
    import MarketingFooter from './MarketingFooter.vue';
</script>

<template>
    <MarketingHeader/>
    <RouterView />
    <MarketingFooter />
</template>