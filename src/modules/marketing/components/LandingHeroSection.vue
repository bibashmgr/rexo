<script setup lang="ts">
    import { RouterLink } from 'vue-router';
    import { Badge } from '@/shared/components/badge';
    import { Button } from '@/shared/components/button';
    import HeroResumeStack from './HeroResumeStack.vue';
</script>

<template>
    <section>
        <div class="container mx-auto w-full px-6 pt-16 flex flex-col justify-center items-center">
            <div class="max-w-2xl flex flex-col justify-center items-center gap-6">
                <Badge variant="outline">
                    💸 Free resume builder · No paywall
                </Badge>
                <h1 class="text-4xl sm:text-6xl font-bold text-center">Your Career,<br />Perfectly Presented.</h1>
                <p class="text-lg text-center">
                    A great resume shouldn't take a weekend. Choose a template, fill in your experience, and download it free in minutes.
                </p>

                <div class="flex flex-col sm:flex-row gap-4 items-center">
                    <Button as-child size="lg" class="rounded-full">
                        <RouterLink to="/editor">Build my resume</RouterLink>
                    </Button>
                    <Button as-child size="lg" variant="outline" class="rounded-full">
                        <RouterLink to="/templates">See templates</RouterLink>
                    </Button>
                </div>
            </div>
        </div>

        <HeroResumeStack class="mt-12" />
    </section>
</template>