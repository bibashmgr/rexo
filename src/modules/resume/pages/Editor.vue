<script setup lang="ts">
    import { storeToRefs } from 'pinia';
    import EditorLayout from '../components/EditorLayout.vue';
    import { useResumeStore } from '../stores/useResumeStore.ts';
    import PresonalSection from '../components/PresonalSection.vue';

    const resumeStore = useResumeStore();
    const {activeTab} = storeToRefs(resumeStore)
</script>

<template>
    <EditorLayout>
        <div class="rounded-lg border bg-sidebar border-sidebar-border shadow-sm p-4">
            <PresonalSection v-if="activeTab === 'personal'" />
        </div>
    </EditorLayout>
</template>