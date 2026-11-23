<script setup lang="ts">
    import { Button } from '@/shared/components/button';
import { SidebarTrigger } from '@/shared/components/sidebar';
    import { DownloadIcon, SaveIcon } from '@lucide/vue';
</script>

<template>
    <header class="py-2 pl-4 sm:pl-2 pr-4">
        <div class="bg-sidebar shadow-sm h-14 px-2 rounded-lg border border-sidebar-border flex items-center gap-2 justify-between">
            <SidebarTrigger />

            <div class="flex flex-row gap-2 items-center">
                <Button size="sm">
                    <SaveIcon />
                    Save
                </Button>
                <Button size="sm" variant="outline">
                    <DownloadIcon />
                    Download
                </Button>
            </div>
        </div>
    </header>
</template>