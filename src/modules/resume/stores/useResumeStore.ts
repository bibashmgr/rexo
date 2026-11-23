import { ref } from "vue";
import { defineStore } from "pinia";

import type { Resume } from "../types/resume";
import { DEFAULT_RESUME } from "../constants/default-resume";

export const useResumeStore = defineStore(
  "resume",
  () => {
    const activeTab = ref<string>("personal");
    const resume = ref<Resume>(structuredClone(DEFAULT_RESUME));

    function setActiveTab(payload: string): void {
      activeTab.value = payload;
    }

    function setResume(payload: Resume): void {
      resume.value = structuredClone(payload);
    }

    function updateResume(payload: Partial<Resume>): void {
      Object.assign(resume.value, payload);
    }

    function resetResume(): void {
      resume.value = structuredClone(DEFAULT_RESUME);
    }

    return {
      activeTab,
      resume,
      setActiveTab,
      setResume,
      updateResume,
      resetResume,
    };
  },
  {
    persist: {
      key: "resume-editor",
      pick: ["resume", "activeTab"],
    },
  },
);
