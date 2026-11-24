<script setup lang="ts">
/** Decorative fan of three mock resumes for the landing hero. Purely visual, not real templates. */

type Row = { role: string; company: string; years: string };

type MockResume = {
  name: string;
  title: string;
  accent: string;
  experience: Row[];
  education: Row;
};

const experience = (companies: [string, string, string], roles: [string, string, string]) => [
  { role: roles[0], company: companies[0], years: "2022 – Now" },
  { role: roles[1], company: companies[1], years: "2019 – 2022" },
  { role: roles[2], company: companies[2], years: "2018 – 2019" },
];

const left: MockResume = {
  name: "Priya Shah",
  title: "Registered Nurse",
  accent: "#15803d",
  experience: experience(
    ["Bir Hospital", "Patan Hospital", "Nepal Mediciti"],
    ["Senior Staff Nurse", "Staff Nurse", "Nursing Intern"],
  ),
  education: { role: "B.Sc. Nursing", company: "", years: "2014 – 2018" },
};

const center: MockResume = {
  name: "Sita Gurung",
  title: "Product Marketing Manager",
  accent: "#1d4ed8",
  experience: experience(
    ["Sagarmatha Health", "Patan Digital", "Himalayan Co."],
    ["Senior Marketing Manager", "Marketing Manager", "Marketing Associate"],
  ),
  education: { role: "B.A. Communication", company: "", years: "2014 – 2018" },
};

const right: MockResume = {
  name: "Anish Thapa",
  title: "Software Engineer",
  accent: "#c2410c",
  experience: experience(
    ["Sagarmatha Labs", "Kathmandu Soft", "Everest Apps"],
    ["Senior Software Engineer", "Software Engineer", "Junior Developer"],
  ),
  education: { role: "B.E. Computer", company: "", years: "2014 – 2018" },
};

const cards = [
  {
    resume: left,
    centered: false,
    class: "left-[8%] top-20 hidden w-[300px] -rotate-6 sm:block",
    delay: "150ms",
  },
  {
    resume: right,
    centered: false,
    class: "right-[8%] top-20 hidden w-[300px] rotate-6 sm:block",
    delay: "150ms",
  },
  {
    resume: center,
    centered: true,
    class: "left-1/2 top-6 z-10 w-[300px] -translate-x-1/2 sm:w-[340px]",
    delay: "0ms",
  },
];

/** Widths for the grey placeholder "text" bars. */
const barWidths = ["w-full", "w-11/12", "w-2/3"];
</script>

<template>
  <div aria-hidden="true" class="pointer-events-none select-none">
    <div class="relative mx-auto h-[320px] max-w-5xl overflow-hidden px-6 sm:h-[380px]">
      <article
        v-for="card in cards"
        :key="card.resume.name"
        :class="[
          'absolute rounded-2xl border bg-white p-6 text-[#111827] shadow-xl',
          'animate-in fade-in slide-in-from-bottom-8 duration-700',
          card.class,
        ]"
        :style="{ animationDelay: card.delay, animationFillMode: 'both' }"
      >
        <header :class="card.centered ? 'text-center' : ''">
          <h3 class="text-2xl font-bold tracking-tight">{{ card.resume.name }}</h3>
          <p
            class="mt-1 text-sm"
            :style="{ color: card.centered ? '#6b7280' : card.resume.accent }"
          >
            {{ card.resume.title }}
          </p>
        </header>

        <div v-if="card.centered" class="mt-5 h-px bg-[#e5e7eb]" />

        <section class="mt-5">
          <h4
            class="text-[10px] font-semibold tracking-[0.15em] uppercase"
            :style="{ color: card.resume.accent }"
          >
            Profile
          </h4>
          <div class="mt-2 flex flex-col gap-1.5">
            <span
              v-for="width in barWidths"
              :key="width"
              :class="['h-1.5 rounded-full bg-[#e5e7eb]', width]"
            />
          </div>
        </section>

        <section class="mt-5">
          <h4
            class="text-[10px] font-semibold tracking-[0.15em] uppercase"
            :style="{ color: card.resume.accent }"
          >
            Experience
          </h4>
          <div
            v-for="row in card.resume.experience"
            :key="row.role"
            class="mt-3 flex flex-col gap-1"
          >
            <div class="flex items-baseline justify-between gap-3">
              <span class="truncate text-sm font-semibold">{{ row.role }}</span>
              <span class="shrink-0 text-xs text-[#6b7280]">{{ row.years }}</span>
            </div>
            <span class="text-xs text-[#4b5563]">{{ row.company }}</span>
            <span class="mt-1 h-1.5 w-full rounded-full bg-[#e5e7eb]" />
            <span class="h-1.5 w-3/4 rounded-full bg-[#e5e7eb]" />
          </div>
        </section>

        <section class="mt-5">
          <h4
            class="text-[10px] font-semibold tracking-[0.15em] uppercase"
            :style="{ color: card.resume.accent }"
          >
            Education
          </h4>
          <div class="mt-3 flex items-baseline justify-between gap-3">
            <span class="truncate text-sm font-semibold">{{ card.resume.education.role }}</span>
            <span class="shrink-0 text-xs text-[#6b7280]">{{ card.resume.education.years }}</span>
          </div>
          <span class="mt-2 block h-1.5 w-1/2 rounded-full bg-[#e5e7eb]" />
        </section>
      </article>
    </div>
    <!-- Full-width ledge the cards are cut off by. -->
    <div class="h-12 border-t bg-muted/50" />
  </div>
</template>
