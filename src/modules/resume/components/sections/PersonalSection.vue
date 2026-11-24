<script setup lang="ts">
import { computed, useId } from "vue";
import { Field as VeeField } from "vee-validate";

import EditorSectionHeader from "../EditorSectionHeader.vue";
import EditorSectionNav from "../EditorSectionNav.vue";
import TextField from "../forms/TextField.vue";
import { personalFormSchema } from "../../schemas/personal-form-schema";
import { useSyncedForm } from "../../composables/useSyncedForm";
import { useResumeStore } from "../../stores/useResumeStore";
import { DEFAULT_PERSONAL } from "../../constants/default-resume";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldSet,
  FieldLegend,
} from "@/shared/components/field";
import {
  TagsInput,
  TagsInputInput,
  TagsInputItem,
  TagsInputItemDelete,
  TagsInputItemText,
} from "@/shared/components/tags-input";

const store = useResumeStore();

const form = useSyncedForm(
  personalFormSchema,
  {
    ...DEFAULT_PERSONAL,
    ...store.resume.personal,
    location: { ...DEFAULT_PERSONAL.location, ...store.resume.personal.location },
  },
  (values) => store.updateResume({ personal: values }),
);

const socialsId = useId();
const socialErrors = computed(() =>
  Object.entries(form.errors.value)
    .filter(([path]) => path.startsWith("socials"))
    .map(([, message]) => message),
);

/** Accept "linkedin.com/in/me" as well as full URLs. */
function normalizeLinks(links: unknown[]): string[] {
  return links
    .map((link) => String(link).trim())
    .filter(Boolean)
    .map((link) => (/^https?:\/\//i.test(link) ? link : `https://${link}`));
}
</script>

<template>
  <section class="flex flex-col gap-6">
    <EditorSectionHeader
      section-key="personal"
      title="Personal Information"
      description="Add your personal information so employers can easily reach you."
    />

    <form class="flex flex-col gap-6" @submit.prevent>
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField name="firstName" label="First name" placeholder="Ram" />
        <TextField name="lastName" label="Last name" placeholder="Shah" />
        <TextField name="email" label="Email" type="email" placeholder="ram.shah@example.com" />
        <TextField name="phone" label="Phone" type="tel" placeholder="+977 9841234567" />
      </div>

      <FieldSet class="gap-4">
        <FieldLegend variant="label">Location</FieldLegend>
        <TextField
          name="location.streetAddress"
          label="Street address"
          placeholder="e.g. Baneshwor"
        />
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField name="location.city" label="City" placeholder="e.g. Kathmandu" />
          <TextField
            name="location.state"
            label="State / Province"
            placeholder="e.g. Bagmati Province"
          />
          <TextField name="location.country" label="Country" placeholder="e.g. Nepal" />
          <TextField name="location.postalCode" label="Postal code" placeholder="e.g. 44600" />
        </div>
      </FieldSet>

      <VeeField v-slot="{ value, handleChange }" name="socials">
        <Field :data-invalid="!!socialErrors.length" class="gap-2">
          <FieldLabel :for="socialsId">Links</FieldLabel>
          <TagsInput
            :model-value="value"
            :aria-invalid="!!socialErrors.length"
            @update:model-value="(links) => handleChange(normalizeLinks(links))"
          >
            <TagsInputItem v-for="link in value" :key="link" :value="link">
              <TagsInputItemText />
              <TagsInputItemDelete />
            </TagsInputItem>
            <TagsInputInput
              :id="socialsId"
              placeholder="linkedin.com/in/ramshah, then press Enter"
            />
          </TagsInput>
          <FieldDescription
            >LinkedIn, GitHub, portfolio… Press Enter after each one.</FieldDescription
          >
          <FieldError v-if="socialErrors.length" :errors="socialErrors" />
        </Field>
      </VeeField>

      <TextField
        name="summary"
        label="Professional summary"
        multiline
        placeholder="Two or three sentences about who you are and what you're looking for."
      />
    </form>

    <EditorSectionNav />
  </section>
</template>
