<script setup lang="ts">
    import { cn } from 'cn';
    import { storeToRefs } from 'pinia';
    import { EyeOffIcon, GalleryVerticalEndIcon, LayoutTemplateIcon, SettingsIcon } from '@lucide/vue';
    import {Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, } from '@/shared/components/sidebar';
    import { editorSections } from '../constants/editor-sections';
    import {useResumeStore} from "../stores/useResumeStore";

    const resumeStore = useResumeStore();
    const { resume, activeTab } = storeToRefs(resumeStore);
</script>

<template>
    <Sidebar variant="floating">
        <SidebarHeader>
            <SidebarMenu>
                <SidebarMenuItem>
                    <RouterLink to="/">
                        <SidebarMenuButton size="lg">
                            <div class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                                <GalleryVerticalEndIcon class="size-4" />
                            </div>
                            <div class="grid flex-1 text-left text-sm leading-tight">
                                <span class="truncate font-semibold">REXO</span>
                            </div>
                    </SidebarMenuButton>
                    </RouterLink>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
            <SidebarGroup>
                <SidebarGroupLabel>Sections</SidebarGroupLabel>
                <SidebarGroupContent>
                    <SidebarMenu v-for="section in editorSections" :key="section.key">
                        <SidebarMenuItem>
                            <SidebarMenuButton :class="cn(resume.settings.visibleSections.includes(section.key) ? 'opacity-100' : 'opacity-50')" :is-active="activeTab === section.key" @click="resumeStore.setActiveTab(section.key)">
                                <component :is="section.icon" :size="20" />
                                {{ section.title }}
                                <EyeOffIcon v-if="!resume.settings.visibleSections.includes(section.key)" class="size-3! ml-auto" />
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton :is-active="activeTab === 'templates'" @click="resumeStore.setActiveTab('templates')">
                            <LayoutTemplateIcon/> Templates
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton :is-active="activeTab === 'settings'" @click="resumeStore.setActiveTab('settings')">
                            <SettingsIcon/> Settings
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
        </SidebarFooter>
    </Sidebar>
</template>