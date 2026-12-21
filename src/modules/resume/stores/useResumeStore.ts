import { ref } from "vue";
import { defineStore } from "pinia";

import type { ListItem, Resume } from "../types/resume";
import type { Settings } from "../types/settings";
import type { EditorTab, ListSectionKey, SectionKey } from "../constants/editor-sections";
import { DEFAULT_RESUME } from "../constants/default-resume";
import { SAMPLE_RESUME } from "../constants/sample-resume";
import { resumeSchema } from "../schemas/resume-schema";

export type MoveDirection = -1 | 1;

function moveInArray<T>(items: T[], index: number, direction: MoveDirection): boolean {
  const target = index + direction;
  if (index < 0 || target < 0 || target >= items.length) return false;
  [items[index], items[target]] = [items[target]!, items[index]!];
  return true;
}

/** Keep the `order` field (education, experience, projects) in step with array position. */
function syncOrder(items: object[]): void {
  items.forEach((item, index) => {
    if ("order" in item) (item as { order: number }).order = index;
  });
}

export const useResumeStore = defineStore(
  "resume",
  () => {
    const activeTab = ref<EditorTab>("personal");
    // First-time visitors start from sample content so the preview isn't blank; a saved resume
    // replaces this on hydrate, and resets still clear to DEFAULT_RESUME.
    const resume = ref<Resume>(structuredClone(SAMPLE_RESUME));
    /**
     * Bumped whenever the resume is replaced from outside the forms (reset, import), so the
     * editor can remount its forms with fresh initial values. Not persisted.
     */
    const revision = ref(0);

    function list<K extends ListSectionKey>(key: K): ListItem<K>[] {
      return resume.value[key] as unknown as ListItem<K>[];
    }

    function setActiveTab(payload: EditorTab): void {
      activeTab.value = payload;
    }

    function setResume(payload: Resume): void {
      resume.value = structuredClone(payload);
      revision.value++;
    }

    function updateResume(payload: Partial<Resume>): void {
      Object.assign(resume.value, payload);
    }

    function resetResume(): void {
      setResume(DEFAULT_RESUME);
      activeTab.value = "personal";
    }

    /** Validates unknown JSON and loads it. Throws a readable error if the shape is wrong. */
    function importResume(json: unknown): void {
      const result = resumeSchema.safeParse(json);
      if (!result.success) {
        const issue = result.error.issues[0];
        const where = issue?.path.join(".") || "file";
        throw new Error(`Not a REXO resume file (${where}: ${issue?.message ?? "invalid"})`);
      }
      setResume(result.data as Resume);
    }

    function showSection(key: SectionKey): void {
      const { visibleSections } = resume.value.settings;
      if (!visibleSections.includes(key)) visibleSections.push(key);
    }

    function addItem<K extends ListSectionKey>(key: K, item: ListItem<K>): void {
      const items = list(key);
      items.push(item);
      syncOrder(items);
      showSection(key);
    }

    function updateItem<K extends ListSectionKey>(
      key: K,
      id: string,
      patch: Partial<ListItem<K>>,
    ): void {
      const item = list(key).find((entry) => entry.id === id);
      if (!item) return;
      // id and order are owned by the store; a form holding a stale copy must not overwrite them.
      const rest: Record<string, unknown> = { ...patch };
      delete rest.id;
      delete rest.order;
      Object.assign(item, rest);
    }

    function removeItem(key: ListSectionKey, id: string): void {
      const items = list(key);
      const index = items.findIndex((entry) => entry.id === id);
      if (index === -1) return;
      items.splice(index, 1);
      syncOrder(items);
    }

    function moveItem(key: ListSectionKey, id: string, direction: MoveDirection): void {
      const items = list(key);
      if (
        moveInArray(
          items,
          items.findIndex((entry) => entry.id === id),
          direction,
        )
      ) {
        syncOrder(items);
      }
    }

    function resetSection(key: SectionKey): void {
      updateResume({ [key]: structuredClone(DEFAULT_RESUME[key]) });
      revision.value++;
    }

    /** "personal" is always the resume header, so it stays first and can't be moved. */
    function canMoveSection(key: SectionKey, direction: MoveDirection): boolean {
      if (key === "personal") return false;
      const order = resume.value.settings.sectionOrder;
      const target = order.indexOf(key) + direction;
      return target >= 1 && target < order.length;
    }

    function moveSection(key: SectionKey, direction: MoveDirection): void {
      if (!canMoveSection(key, direction)) return;
      const order = resume.value.settings.sectionOrder;
      moveInArray(order, order.indexOf(key), direction);
    }

    function isSectionVisible(key: SectionKey): boolean {
      return resume.value.settings.visibleSections.includes(key);
    }

    function toggleSectionVisibility(key: SectionKey): void {
      if (key === "personal") return;
      const settings = resume.value.settings;
      settings.visibleSections = isSectionVisible(key)
        ? settings.visibleSections.filter((section) => section !== key)
        : [...settings.visibleSections, key];
    }

    function updateSettings(patch: Partial<Settings>): void {
      Object.assign(resume.value.settings, patch);
    }

    return {
      activeTab,
      resume,
      revision,
      setActiveTab,
      setResume,
      updateResume,
      resetResume,
      importResume,
      addItem,
      updateItem,
      removeItem,
      moveItem,
      resetSection,
      canMoveSection,
      moveSection,
      isSectionVisible,
      toggleSectionVisibility,
      updateSettings,
    };
  },
  {
    persist: {
      key: "resume-editor",
      pick: ["resume", "activeTab"],
      afterHydrate: ({ store }) => {
        // Older saves may predate fields added later; fill gaps from the defaults.
        const saved = store.resume as Resume;
        store.resume = {
          ...structuredClone(DEFAULT_RESUME),
          ...saved,
          personal: { ...DEFAULT_RESUME.personal, ...saved.personal },
          settings: { ...DEFAULT_RESUME.settings, ...saved.settings },
        };
      },
    },
  },
);
