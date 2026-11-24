<script setup lang="ts">
import ListSectionEditor from "../ListSectionEditor.vue";
import ExperienceItemForm from "../forms/ExperienceItemForm.vue";
import { createExperience } from "../../constants/default-resume";
</script>

<template>
  <ListSectionEditor
    section-key="experience"
    title="Experience"
    description="Jobs, internships and freelance work, most recent first."
    add-label="Add experience"
    empty-text="No experience added yet."
    :create-item="createExperience"
    :item-title="(item) => item.position"
    :item-subtitle="(item) => item.company"
  >
    <template #item="{ item }">
      <ExperienceItemForm :item="item" />
    </template>
  </ListSectionEditor>
</template>
