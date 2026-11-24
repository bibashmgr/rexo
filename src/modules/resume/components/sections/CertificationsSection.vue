<script setup lang="ts">
import ListSectionEditor from "../ListSectionEditor.vue";
import CertificationItemForm from "../forms/CertificationItemForm.vue";
import { createCertification } from "../../constants/default-resume";
</script>

<template>
  <ListSectionEditor
    section-key="certifications"
    title="Certifications"
    description="Licenses and certificates that back up your skills."
    add-label="Add certification"
    empty-text="No certifications added yet."
    :create-item="createCertification"
    :item-title="(item) => item.name"
    :item-subtitle="(item) => item.issuer"
  >
    <template #item="{ item }">
      <CertificationItemForm :item="item" />
    </template>
  </ListSectionEditor>
</template>
