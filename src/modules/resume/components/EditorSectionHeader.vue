<script setup lang="ts">
    import { Button } from '@/shared/components/button';
    import { Tooltip } from '@/shared/components/tooltip';
    import TooltipContent from '@/shared/components/tooltip/TooltipContent.vue';
    import TooltipTrigger from '@/shared/components/tooltip/TooltipTrigger.vue';
    import { ArrowDownIcon, ArrowUpIcon, EyeIcon, RefreshCcwIcon } from '@lucide/vue';

    const props = defineProps({
        sectionKey: String,
        title: String,
        description: String
    });
</script>

<template>
    <div class="flex flex-row gap-6 items-start">
        <div>
            <h2 class="text-xl font-bold">{{ props.title }}</h2>
            <p class="text-sm text-muted-foreground">
                {{ props.description }}
            </p>
        </div>

        <div class="flex items-center gap-1 h-9 rounded-full p-1.5 bg-muted border">
            <Tooltip>
                <TooltipTrigger as-child>
                    <Button size="icon-xs" variant="outline" class="rounded-full">
                        <RefreshCcwIcon />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    Reset section
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger as-child>
                    <Button size="icon-xs" variant="outline" class="rounded-full" :disabled="props.sectionKey === 'personal'">
                        <ArrowUpIcon />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    Move up
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger as-child>
                    <Button size="icon-xs" variant="outline" class="rounded-full" :disabled="props.sectionKey === 'personal'">
                        <ArrowDownIcon />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    Move down
                </TooltipContent>
            </Tooltip>

            <Tooltip>
                <TooltipTrigger as-child>
                    <Button size="icon-xs" variant="outline" class="rounded-full" :disabled="props.sectionKey === 'personal'">
                        <EyeIcon />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    Hide section
                </TooltipContent>
            </Tooltip>
        </div>
    </div>
</template>