<script setup lang="ts">
import ListSectionEditor from "../ListSectionEditor.vue";
import LanguageItemForm from "../forms/LanguageItemForm.vue";
import { createLanguage } from "../../constants/default-resume";
import { capitalize } from "../../utils/format";
</script>

<template>
  <ListSectionEditor
    section-key="languages"
    title="Languages"
    description="Languages you speak and how well."
    add-label="Add language"
    empty-text="No languages added yet."
    :create-item="createLanguage"
    :item-title="(item) => item.name"
    :item-subtitle="(item) => capitalize(item.proficiency)"
  >
    <template #item="{ item }">
      <LanguageItemForm :item="item" />
    </template>
  </ListSectionEditor>
</template>
