<script setup lang="ts">
    import { SidebarInset,  SidebarProvider} from '@/shared/components/sidebar';
    import EditorSidebar from './EditorSidebar.vue';
    import EditorHeader from './EditorHeader.vue';
    import EditorPreview from './EditorPreview.vue';
</script>

<template>
    <SidebarProvider>
        <EditorSidebar />
        <SidebarInset>
            <EditorHeader />
            <main class="py-2 pl-4 sm:pl-2 pr-4">
               <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <slot />
                    <EditorPreview />
               </div>
            </main>
        </SidebarInset>
    </SidebarProvider>
</template>