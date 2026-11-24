<script setup lang="ts" generic="K extends ListSectionKey">
import { computed, ref } from "vue";
import { storeToRefs } from "pinia";
import { ArrowDownIcon, ArrowUpIcon, PlusIcon, Trash2Icon } from "@lucide/vue";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/components/accordion";
import { Button } from "@/shared/components/button";
import EditorSectionHeader from "./EditorSectionHeader.vue";
import EditorSectionNav from "./EditorSectionNav.vue";
import IconButton from "./IconButton.vue";
import ConfirmDialog from "./ConfirmDialog.vue";
import { useResumeStore } from "../stores/useResumeStore";
import type { ListSectionKey } from "../constants/editor-sections";
import type { ListItem } from "../types/resume";

const props = defineProps<{
  sectionKey: K;
  title: string;
  description: string;
  addLabel: string;
  emptyText: string;
  createItem: () => ListItem<K>;
  /** Heading shown on the collapsed card. */
  itemTitle: (item: ListItem<K>) => string;
  itemSubtitle?: (item: ListItem<K>) => string;
}>();

defineSlots<{ item(props: { item: ListItem<K> }): unknown }>();

const store = useResumeStore();
const { resume } = storeToRefs(store);

const items = computed(() => resume.value[props.sectionKey] as unknown as ListItem<K>[]);
const open = ref<string[]>([]);
const pendingDelete = ref<ListItem<K> | null>(null);
const deleteOpen = ref(false);

function askDelete(item: ListItem<K>) {
  pendingDelete.value = item;
  deleteOpen.value = true;
}

function add() {
  const item = props.createItem();
  store.addItem(props.sectionKey, item);
  open.value = [...open.value, item.id];
}

function confirmDelete() {
  if (pendingDelete.value) store.removeItem(props.sectionKey, pendingDelete.value.id);
  pendingDelete.value = null;
}
</script>

<template>
  <section class="flex flex-col gap-6">
    <EditorSectionHeader :section-key="sectionKey" :title="title" :description="description" />

    <p
      v-if="!items.length"
      class="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground"
    >
      {{ emptyText }}
    </p>

    <Accordion v-else v-model="open" type="multiple" class="rounded-lg border bg-background">
      <AccordionItem v-for="(item, index) in items" :key="item.id" :value="item.id">
        <div class="flex items-center gap-2 px-4">
          <AccordionTrigger class="min-w-0 flex-1 hover:no-underline">
            <span class="flex min-w-0 flex-col">
              <span class="truncate font-medium w-28 sm:w-auto">{{ itemTitle(item) || "Untitled" }}</span>
              <span
                v-if="itemSubtitle && itemSubtitle(item)"
                class="truncate text-xs font-normal text-muted-foreground w-28 sm:w-auto"
              >
                {{ itemSubtitle(item) }}
              </span>
            </span>
          </AccordionTrigger>
          <div class="ml-auto flex shrink-0 items-center gap-1">
            <IconButton
              label="Move up"
              :disabled="index === 0"
              @click="store.moveItem(sectionKey, item.id, -1)"
            >
              <ArrowUpIcon />
            </IconButton>
            <IconButton
              label="Move down"
              :disabled="index === items.length - 1"
              @click="store.moveItem(sectionKey, item.id, 1)"
            >
              <ArrowDownIcon />
            </IconButton>
            <IconButton
              label="Delete"
              class="hover:text-destructive"
              @click="askDelete(item)"
            >
              <Trash2Icon />
            </IconButton>
          </div>
        </div>
        <AccordionContent class="px-4">
          <slot name="item" :item="item" />
        </AccordionContent>
      </AccordionItem>
    </Accordion>

    <Button type="button" variant="outline" class="self-start" @click="add">
      <PlusIcon />
      {{ addLabel }}
    </Button>

    <EditorSectionNav />

    <ConfirmDialog
      v-model:open="deleteOpen"
      title="Delete this entry?"
      :description="`“${pendingDelete ? itemTitle(pendingDelete) || 'Untitled' : ''}” will be removed from your resume.`"
      confirm-label="Delete"
      @confirm="confirmDelete"
    />
  </section>
</template>
