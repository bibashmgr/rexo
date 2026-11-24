import { PAGE_SIZES } from "../constants/page-sizes";
import type { PageSize } from "../types/settings";
import { paginate } from "./paginate";

type ExportOptions = { pageSize: PageSize; fileName: string };

/**
 * Renders the resume page to a multi-page PDF and starts the download.
 * The page is cloned off-screen at full size so the preview's zoom doesn't affect quality.
 */
export async function exportResumePdf(source: HTMLElement, options: ExportOptions): Promise<void> {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas-pro"),
    import("jspdf"),
  ]);

  const size = PAGE_SIZES[options.pageSize];
  await document.fonts.ready;

  const host = document.createElement("div");
  host.style.cssText = `position:absolute;top:0;left:-100000px;width:${size.width}px;`;
  const clone = source.cloneNode(true) as HTMLElement;
  clone.style.transform = "none";
  host.appendChild(clone);
  document.body.appendChild(host);

  try {
    const pages = paginate(clone, size.height);
    const totalHeight = Math.round(size.height * pages);
    clone.style.minHeight = `${totalHeight}px`;
    clone.style.height = `${totalHeight}px`;

    const scale = 2;
    const canvas = await html2canvas(clone, {
      scale,
      backgroundColor: "#ffffff",
      useCORS: true,
      logging: false,
      width: size.width,
      height: totalHeight,
      windowWidth: size.width,
    });

    const pdf = new jsPDF({ unit: "pt", format: size.jsPdfFormat, orientation: "portrait" });
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const slicePx = (canvas.width * size.height) / size.width;

    const slice = document.createElement("canvas");
    slice.width = canvas.width;
    const context = slice.getContext("2d");
    if (!context) throw new Error("Canvas is not supported in this browser");

    for (let index = 0; index < pages; index++) {
      const top = Math.round(index * slicePx);
      const height = Math.min(Math.round(slicePx), canvas.height - top);
      if (height <= 2) break;

      slice.height = Math.round(slicePx);
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, slice.width, slice.height);
      context.drawImage(canvas, 0, top, canvas.width, height, 0, 0, canvas.width, height);

      if (index > 0) pdf.addPage();
      pdf.addImage(slice.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, pdfWidth, pdfHeight);
    }

    pdf.save(options.fileName);
  } finally {
    host.remove();
  }
}

export function resumeFileName(firstName: string, lastName: string, extension: string): string {
  const base = [firstName, lastName]
    .map((part) =>
      part
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-"),
    )
    .filter(Boolean)
    .join("-");
  return `${base ? `${base}-resume` : "resume"}.${extension}`;
}
