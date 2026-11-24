<script setup lang="ts">
import { computed } from "vue";
import { LinkIcon, MailIcon, MapPinIcon, PhoneIcon } from "@lucide/vue";

import type { Resume } from "../types/resume";
import { useResumeView, type ContactItem } from "../composables/useResumeView";
import { readableTextColor } from "../utils/color";
import EntryBullets from "./EntryBullets.vue";

const props = defineProps<{ resume: Resume }>();
const view = useResumeView(() => props.resume);

const SIDEBAR_KEYS = ["skillGroups", "languages"];
const sidebarSections = computed(() =>
  view.value.sections.filter((section) => SIDEBAR_KEYS.includes(section.key)),
);
const mainSections = computed(() =>
  view.value.sections.filter((section) => !SIDEBAR_KEYS.includes(section.key)),
);

const sidebarText = computed(() => readableTextColor(props.resume.settings.primaryColor));

const contactIcons: Record<ContactItem["kind"], typeof MailIcon> = {
  email: MailIcon,
  phone: PhoneIcon,
  location: MapPinIcon,
  link: LinkIcon,
};
</script>

<template>
  <div class="flex min-h-[inherit] leading-[1.45]">
    <aside
      class="w-[34%] shrink-0 px-[24px] py-[40px] text-[0.92em]"
      :style="{ backgroundColor: 'var(--resume-primary)', color: sidebarText }"
    >
      <div data-pdf-block>
        <h1 class="text-[1.9em] font-bold leading-tight break-words">{{ view.fullName }}</h1>
      </div>

      <ul v-if="view.contacts.length" class="mt-[1.2em] flex flex-col gap-[0.5em]" data-pdf-block>
        <li
          v-for="contact in view.contacts"
          :key="contact.label"
          class="flex items-start gap-[0.6em]"
        >
          <component
            :is="contactIcons[contact.kind]"
            class="mt-[0.2em] size-[1em] shrink-0 opacity-80"
          />
          <span class="break-all">{{ contact.label }}</span>
        </li>
      </ul>

      <section v-for="section in sidebarSections" :key="section.key" class="mt-[1.6em]">
        <h2
          class="mb-[0.5em] border-b pb-[0.2em] text-[0.95em] font-bold uppercase tracking-[0.1em]"
          :style="{ borderColor: sidebarText }"
          data-pdf-block="keep"
        >
          {{ section.title }}
        </h2>

        <template v-if="section.kind === 'skills'">
          <div
            v-for="group in section.groups"
            :key="group.id"
            class="mb-[0.7em]"
            data-pdf-block
          >
            <p v-if="group.name" class="font-semibold">{{ group.name }}</p>
            <ul class="mt-[0.2em] flex flex-col gap-[0.1em]">
              <li
                v-for="skill in group.skills"
                :key="skill.id"
                class="flex justify-between gap-[0.5em]"
              >
                <span>{{ skill.name }}</span>
                <span class="text-[0.85em] opacity-75">{{ skill.level }}</span>
              </li>
            </ul>
          </div>
        </template>

        <ul v-else-if="section.kind === 'languages'" class="flex flex-col gap-[0.2em]" data-pdf-block>
          <li
            v-for="language in section.languages"
            :key="language.id"
            class="flex justify-between gap-[0.5em]"
          >
            <span>{{ language.name }}</span>
            <span class="text-[0.85em] opacity-75">{{ language.proficiency }}</span>
          </li>
        </ul>
      </section>
    </aside>

    <main class="min-w-0 flex-1 px-[32px] py-[40px]">
      <section v-if="view.summary">
        <h2
          class="text-[1.05em] font-bold uppercase tracking-[0.1em]"
          :style="{ color: 'var(--resume-primary)' }"
          data-pdf-block="keep"
        >
          Profile
        </h2>
        <p class="mt-[0.4em] whitespace-pre-wrap text-[#374151]" data-pdf-block>
          {{ view.summary }}
        </p>
      </section>

      <section
        v-for="(section, index) in mainSections"
        :key="section.key"
        :class="index > 0 || view.summary ? 'mt-[1.4em]' : ''"
      >
        <h2
          class="text-[1.05em] font-bold uppercase tracking-[0.1em]"
          :style="{ color: 'var(--resume-primary)' }"
          data-pdf-block="keep"
        >
          {{ section.title }}
        </h2>

        <template v-if="section.kind === 'entries'">
          <div
            v-for="entry in section.entries"
            :key="entry.id"
            class="mt-[0.6em] border-l-2 pl-[0.8em]"
            :style="{ borderColor: 'var(--resume-primary)' }"
            data-pdf-block
          >
            <div class="flex items-baseline justify-between gap-[1em]">
              <h3 class="font-bold">{{ entry.title }}</h3>
              <span class="shrink-0 text-[0.88em] text-[#6b7280]">{{ entry.date }}</span>
            </div>
            <p v-if="entry.subtitle || entry.meta" class="text-[0.95em] text-[#4b5563]">
              {{ entry.subtitle }}<span v-if="entry.subtitle && entry.meta"> · </span
              >{{ entry.meta }}
            </p>
            <p v-if="entry.link" class="text-[0.88em] text-[#6b7280]">{{ entry.link.label }}</p>
            <EntryBullets :bullets="entry.bullets" class="text-[#374151]" />
          </div>
        </template>
      </section>
    </main>
  </div>
</template>
