<script setup lang="ts">
import ListSectionEditor from "../ListSectionEditor.vue";
import EducationItemForm from "../forms/EducationItemForm.vue";
import { createEducation } from "../../constants/default-resume";
import { joinNonEmpty } from "../../utils/format";
</script>

<template>
  <ListSectionEditor
    section-key="education"
    title="Education"
    description="Schools, universities and programs, most recent first."
    add-label="Add education"
    empty-text="No education added yet."
    :create-item="createEducation"
    :item-title="(item) => item.institution"
    :item-subtitle="(item) => joinNonEmpty([item.degree, item.fieldOfStudy], ', ')"
  >
    <template #item="{ item }">
      <EducationItemForm :item="item" />
    </template>
  </ListSectionEditor>
</template>
