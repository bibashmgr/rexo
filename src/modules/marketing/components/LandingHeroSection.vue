<script setup lang="ts">
    import { RouterLink } from 'vue-router';
    import Badge from '@/shared/components/badge/Badge.vue';
    import Button from '@/shared/components/button/Button.vue';
</script>

<template>
    <section class="px-6">
        <div class="container mx-auto w-full min-h-[80dvh] py-12 flex justify-center items-center">
            <div class="max-w-2xl flex flex-col justify-center items-center gap-6">
                <Badge variant="outline">
                    💸 Free resume builder · No paywall
                </Badge>
                <h1 class="text-5xl sm:text-6xl font-bold text-center">Your Career,<br />Perfectly Presented.</h1>
                <p class="text-lg text-center">
                    A great resume shouldn't take a weekend. Choose a template, fill in your experience, and download it free in minutes.
                </p>

                <div class="flex flex-row gap-4 items-center">
                    <RouterLink to="/editor">
                        <Button size="lg" class="rounded-full">
                            Build my resume
                        </Button>
                    </RouterLink>
                    <RouterLink to="/templates">
                        <Button size="lg" variant="outline" class="rounded-full">
                            See templates
                        </Button>
                    </RouterLink>
                </div>
            </div>
        </div>
    </section>
</template>