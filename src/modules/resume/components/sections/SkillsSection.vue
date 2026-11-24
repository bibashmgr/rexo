<script setup lang="ts">
import ListSectionEditor from "../ListSectionEditor.vue";
import SkillGroupItemForm from "../forms/SkillGroupItemForm.vue";
import { createSkillGroup } from "../../constants/default-resume";
import { joinNonEmpty } from "../../utils/format";
</script>

<template>
  <ListSectionEditor
    section-key="skillGroups"
    title="Skills"
    description="Group related skills together, like Frontend or Tools."
    add-label="Add skill group"
    empty-text="No skill groups added yet."
    :create-item="createSkillGroup"
    :item-title="(item) => item.name"
    :item-subtitle="
      (item) =>
        joinNonEmpty(
          item.skills.map((skill) => skill.name),
          ', ',
        )
    "
  >
    <template #item="{ item }">
      <SkillGroupItemForm :item="item" />
    </template>
  </ListSectionEditor>
</template>
