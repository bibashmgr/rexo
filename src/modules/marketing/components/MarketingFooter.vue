<script setup lang="ts">
    import { RouterLink } from 'vue-router';
    import { footerNavigationItems } from '../constants/footer-navigation-items';
</script>

<template>
    <footer class="px-6">
        <div class="container mx-auto w-full h-20 flex justify-between items-center gap-6">
            <p class="text-sm">&copy; 2026 REXO</p>

            <ul class="flex flex-row items-center gap-6">
                <li v-for="item in footerNavigationItems" :key="item.title" class="text-sm hover:underline underline-offset-2">
                    <RouterLink :to="item.path">
                        {{ item.title }}
                    </RouterLink>
                </li>
            </ul>
        </div>
    </footer>
</template>