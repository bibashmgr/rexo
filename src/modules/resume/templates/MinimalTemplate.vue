<script setup lang="ts">
import type { Resume } from "../types/resume";
import { useResumeView } from "../composables/useResumeView";
import EntryBullets from "./EntryBullets.vue";

const props = defineProps<{ resume: Resume }>();
const view = useResumeView(() => props.resume);
</script>

<template>
  <div class="px-[44px] py-[40px] text-[0.95em] leading-[1.4]">
    <header data-pdf-block>
      <h1 class="text-[1.9em] font-semibold leading-tight">{{ view.fullName }}</h1>
      <p v-if="view.contacts.length" class="mt-[0.3em] text-[0.9em] text-[#4b5563]">
        <template v-for="(contact, index) in view.contacts" :key="contact.label">
          <span v-if="index > 0" class="mx-[0.45em] text-[#9ca3af]">|</span>
          <span>{{ contact.label }}</span>
        </template>
      </p>
    </header>

    <p v-if="view.summary" class="mt-[0.9em] whitespace-pre-wrap text-[#374151]" data-pdf-block>
      {{ view.summary }}
    </p>

    <section v-for="section in view.sections" :key="section.key" class="mt-[1em]">
      <div class="flex items-center gap-[0.6em]" data-pdf-block="keep">
        <h2
          class="text-[0.8em] font-semibold uppercase tracking-[0.14em]"
          :style="{ color: 'var(--resume-primary)' }"
        >
          {{ section.title }}
        </h2>
        <div class="h-px flex-1 bg-[#e5e7eb]" />
      </div>

      <template v-if="section.kind === 'entries'">
        <div
          v-for="entry in section.entries"
          :key="entry.id"
          class="mt-[0.45em]"
          data-pdf-block
        >
          <div class="flex items-baseline justify-between gap-[1em]">
            <p>
              <span class="font-semibold">{{ entry.title }}</span>
              <span v-if="entry.subtitle" class="text-[#4b5563]"> — {{ entry.subtitle }}</span>
              <span v-if="entry.meta" class="text-[#6b7280]"> · {{ entry.meta }}</span>
            </p>
            <span class="shrink-0 text-[0.88em] text-[#6b7280]">{{ entry.date }}</span>
          </div>
          <p v-if="entry.link" class="text-[0.88em] text-[#6b7280]">{{ entry.link.label }}</p>
          <EntryBullets :bullets="entry.bullets" class="text-[#374151]" />
        </div>
      </template>

      <div
        v-else-if="section.kind === 'skills'"
        class="mt-[0.45em] grid grid-cols-[max-content_1fr] gap-x-[1em] gap-y-[0.2em]"
        data-pdf-block
      >
        <template v-for="group in section.groups" :key="group.id">
          <span class="font-semibold">{{ group.name }}</span>
          <span class="text-[#374151]">
            {{ group.skills.map((skill) => skill.name).join(" · ") }}
          </span>
        </template>
      </div>

      <p v-else class="mt-[0.45em] text-[#374151]" data-pdf-block>
        <template v-for="(language, index) in section.languages" :key="language.id">
          <span v-if="index > 0" class="mx-[0.45em] text-[#9ca3af]">|</span>
          <span class="font-semibold text-[#111827]">{{ language.name }}</span>
          {{ language.proficiency }}
        </template>
      </p>
    </section>
  </div>
</template>
