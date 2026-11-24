<script setup lang="ts">
import { ref, useTemplateRef } from "vue";
import { storeToRefs } from "pinia";
import { toast } from "vue-sonner";
import {
  CloudCheckIcon,
  DownloadIcon,
  EllipsisIcon,
  FileJsonIcon,
  RotateCcwIcon,
  UploadIcon,
} from "@lucide/vue";

import { Button } from "@/shared/components/button";
import { SidebarTrigger } from "@/shared/components/sidebar";
import { Spinner } from "@/shared/components/spinner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/dropdown-menu";
import ConfirmDialog from "./ConfirmDialog.vue";
import { useResumeStore } from "../stores/useResumeStore";
import { previewPageElement } from "../composables/usePreviewPage";
import { exportResumePdf, resumeFileName } from "../utils/export-pdf";

const store = useResumeStore();
const { resume } = storeToRefs(store);

const downloading = ref(false);
const confirmReset = ref(false);
const fileInput = useTemplateRef<HTMLInputElement>("fileInput");

function fileName(extension: string) {
  const { firstName, lastName } = resume.value.personal;
  return resumeFileName(firstName, lastName, extension);
}

async function downloadPdf() {
  const page = previewPageElement.value;
  if (!page || downloading.value) return;
  downloading.value = true;
  try {
    await exportResumePdf(page, {
      pageSize: resume.value.settings.pageSize,
      fileName: fileName("pdf"),
    });
    toast.success("Your resume PDF is downloading");
  } catch (error) {
    console.error(error);
    toast.error("Couldn't create the PDF", {
      description: error instanceof Error ? error.message : "Please try again.",
    });
  } finally {
    downloading.value = false;
  }
}

function exportJson() {
  const blob = new Blob([JSON.stringify(resume.value, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName("json");
  link.click();
  URL.revokeObjectURL(url);
  toast.success("Backup saved", { description: "Import it later to pick up where you left off." });
}

async function importJson(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = "";
  if (!file) return;
  try {
    store.importResume(JSON.parse(await file.text()));
    toast.success("Resume imported");
  } catch (error) {
    toast.error("Couldn't import that file", {
      description: error instanceof SyntaxError ? "It isn't valid JSON." : (error as Error).message,
    });
  }
}

function resetAll() {
  store.resetResume();
  toast.success("Started a fresh resume");
}
</script>

<template>
  <header class="py-2 pr-4 pl-4 sm:pl-2">
    <div
      class="flex h-14 items-center justify-between gap-2 rounded-lg border border-sidebar-border bg-sidebar px-2 shadow-sm"
    >
      <div class="flex items-center gap-2">
        <SidebarTrigger />
        <span
          class="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex"
          title="Changes are saved in this browser automatically"
        >
          <CloudCheckIcon class="size-4" />
          Saved in this browser
        </span>
      </div>

      <div class="flex flex-row items-center gap-2">
        <Button size="sm" :disabled="downloading" @click="downloadPdf">
          <Spinner v-if="downloading" />
          <DownloadIcon v-else />
          {{ downloading ? "Preparing…" : "Download PDF" }}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button size="icon-sm" variant="outline" aria-label="More actions">
              <EllipsisIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" class="w-52">
            <DropdownMenuItem @select="exportJson">
              <FileJsonIcon />
              Export backup (JSON)
            </DropdownMenuItem>
            <DropdownMenuItem @select="fileInput?.click()">
              <UploadIcon />
              Import backup…
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" @select="confirmReset = true">
              <RotateCcwIcon />
              Start over
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <input
          ref="fileInput"
          type="file"
          accept="application/json,.json"
          class="hidden"
          @change="importJson"
        />
      </div>
    </div>

    <ConfirmDialog
      v-model:open="confirmReset"
      title="Start over?"
      description="This clears every section and setting. Export a backup first if you might want it back."
      confirm-label="Clear everything"
      @confirm="resetAll"
    />
  </header>
</template>
