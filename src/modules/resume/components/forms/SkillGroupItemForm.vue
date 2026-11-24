<script setup lang="ts">
import { useFieldArray } from "vee-validate";
import { PlusIcon, XIcon } from "@lucide/vue";

import type { Skill, SkillGroup } from "../../types/skill";
import { skillGroupFormSchema } from "../../schemas/skill-group-form-schema";
import { useSyncedForm } from "../../composables/useSyncedForm";
import { useResumeStore } from "../../stores/useResumeStore";
import { createSkill } from "../../constants/default-resume";
import { SKILL_LEVEL_OPTIONS } from "../../constants/select-options";
import { Button } from "@/shared/components/button";
import TextField from "./TextField.vue";
import SelectField from "./SelectField.vue";
import IconButton from "../IconButton.vue";

const props = defineProps<{ item: SkillGroup }>();
const store = useResumeStore();
useSyncedForm(skillGroupFormSchema, props.item, (values) =>
  store.updateItem("skillGroups", props.item.id, values),
);

const { fields, push, remove } = useFieldArray<Skill>("skills");
</script>

<template>
  <form class="flex flex-col gap-4 pb-2" @submit.prevent>
    <TextField name="name" label="Group name" placeholder="e.g. Frontend, Tools, Soft skills" />

    <div class="flex flex-col gap-3">
      <div
        v-for="(field, index) in fields"
        :key="field.key"
        class="grid grid-cols-[1fr_8.5rem_auto] items-start gap-2"
      >
        <TextField :name="`skills[${index}].name`" label="Skill" placeholder="e.g. TypeScript" />
        <SelectField
          :name="`skills[${index}].level`"
          label="Level"
          :options="SKILL_LEVEL_OPTIONS"
        />
        <IconButton label="Remove skill" class="mt-8" @click="remove(index)">
          <XIcon />
        </IconButton>
      </div>
    </div>

    <Button type="button" size="sm" variant="ghost" class="self-start" @click="push(createSkill())">
      <PlusIcon />
      Add skill
    </Button>
  </form>
</template>
