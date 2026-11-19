<script setup lang="ts">
    import Button from '@/shared/components/button/Button.vue';
    import { headerNavigationItems } from '../constants/header-navigation-items';
</script>

<template>
    <header class="px-6">
        <div class="container mx-auto w-full h-16 flex flex-row justify-between items-center gap-6">
            <RouterLink to="/">
                <h3 class="text-xl font-bold">REXO</h3>
            </RouterLink>

            <ul class="flex flex-row gap-6 items-center">
                <li v-for="item in headerNavigationItems" :key="item.title" class="text-sm hover:underline underline-offset-2">
                    <RouterLink :to="item.path">
                        {{ item.title }}
                    </RouterLink>
                </li>

                <RouterLink to="/editor">
                    <Button class="rounded-full cursor-pointer">Build my resume</Button>
                </RouterLink>
            </ul>
        </div>
    </header>
</template>