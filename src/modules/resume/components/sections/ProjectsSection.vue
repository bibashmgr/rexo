<script setup lang="ts">
import ListSectionEditor from "../ListSectionEditor.vue";
import ProjectItemForm from "../forms/ProjectItemForm.vue";
import { createProject } from "../../constants/default-resume";
</script>

<template>
  <ListSectionEditor
    section-key="projects"
    title="Projects"
    description="Things you built or shipped that show off your skills."
    add-label="Add project"
    empty-text="No projects added yet."
    :create-item="createProject"
    :item-title="(item) => item.name"
    :item-subtitle="(item) => item.role"
  >
    <template #item="{ item }">
      <ProjectItemForm :item="item" />
    </template>
  </ListSectionEditor>
</template>
