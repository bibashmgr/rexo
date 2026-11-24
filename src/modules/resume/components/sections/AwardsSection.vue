<script setup lang="ts">
import ListSectionEditor from "../ListSectionEditor.vue";
import AwardItemForm from "../forms/AwardItemForm.vue";
import { createAward } from "../../constants/default-resume";
</script>

<template>
  <ListSectionEditor
    section-key="awards"
    title="Awards"
    description="Honors, prizes and recognition you have received."
    add-label="Add award"
    empty-text="No awards added yet."
    :create-item="createAward"
    :item-title="(item) => item.title"
    :item-subtitle="(item) => item.issuer"
  >
    <template #item="{ item }">
      <AwardItemForm :item="item" />
    </template>
  </ListSectionEditor>
</template>
