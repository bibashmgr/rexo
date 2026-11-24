import { shallowRef } from "vue";

/** The live, paginated resume page in the editor preview. Used as the source for PDF export. */
export const previewPageElement = shallowRef<HTMLElement | null>(null);
