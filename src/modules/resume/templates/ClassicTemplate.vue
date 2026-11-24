<script setup lang="ts">
import type { Resume } from "../types/resume";
import { useResumeView } from "../composables/useResumeView";
import EntryBullets from "./EntryBullets.vue";

const props = defineProps<{ resume: Resume }>();
const view = useResumeView(() => props.resume);
</script>

<template>
  <div class="px-[48px] py-[40px] leading-[1.45]">
    <header class="text-center" data-pdf-block>
      <h1
        class="text-[2.2em] font-bold leading-tight tracking-wide"
        :style="{ color: 'var(--resume-primary)' }"
      >
        {{ view.fullName }}
      </h1>
      <p v-if="view.contacts.length" class="mt-[0.4em] text-[0.9em] text-[#4b5563]">
        <template v-for="(contact, index) in view.contacts" :key="contact.label">
          <span v-if="index > 0" class="mx-[0.5em]">·</span>
          <span>{{ contact.label }}</span>
        </template>
      </p>
    </header>

    <p v-if="view.summary" class="mt-[1em] whitespace-pre-wrap" data-pdf-block>
      {{ view.summary }}
    </p>

    <section v-for="section in view.sections" :key="section.key" class="mt-[1.2em]">
      <h2
        class="border-b pb-[0.15em] text-[1.05em] font-bold uppercase tracking-[0.08em]"
        :style="{ color: 'var(--resume-primary)', borderColor: 'var(--resume-primary)' }"
        data-pdf-block="keep"
      >
        {{ section.title }}
      </h2>

      <template v-if="section.kind === 'entries'">
        <div
          v-for="entry in section.entries"
          :key="entry.id"
          class="mt-[0.6em]"
          data-pdf-block
        >
          <div class="flex items-baseline justify-between gap-[1em]">
            <h3 class="font-bold">{{ entry.title }}</h3>
            <span class="shrink-0 text-[0.9em] text-[#4b5563]">{{ entry.date }}</span>
          </div>
          <div
            v-if="entry.subtitle || entry.meta || entry.link"
            class="flex items-baseline justify-between gap-[1em] text-[0.95em]"
          >
            <span class="italic">{{ entry.subtitle }}</span>
            <span class="shrink-0 text-[0.9em] text-[#4b5563]">
              {{ entry.link?.label ?? entry.meta }}
            </span>
          </div>
          <EntryBullets :bullets="entry.bullets" />
        </div>
      </template>

      <div v-else-if="section.kind === 'skills'" class="mt-[0.6em] flex flex-col gap-[0.25em]">
        <p v-for="group in section.groups" :key="group.id" data-pdf-block>
          <span v-if="group.name" class="font-bold">{{ group.name }}: </span>
          <span>{{ group.skills.map((skill) => skill.name).join(", ") }}</span>
        </p>
      </div>

      <p v-else class="mt-[0.6em]" data-pdf-block>
        <template v-for="(language, index) in section.languages" :key="language.id">
          <span v-if="index > 0" class="mx-[0.5em]">·</span>
          <span class="font-bold">{{ language.name }}</span>
          <span class="text-[#4b5563]"> ({{ language.proficiency }})</span>
        </template>
      </p>
    </section>
  </div>
</template>
