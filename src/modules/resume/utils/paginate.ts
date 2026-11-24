import { PAGE_MARGIN } from "../constants/page-sizes";

/**
 * Pushes blocks marked with `data-pdf-block` down so none straddles a page boundary.
 * Blocks marked `data-pdf-block="keep"` (section headings) are kept together with the block
 * that follows them. Safe to run repeatedly: previous adjustments are cleared first.
 * Returns the number of pages the content needs.
 */
export function paginate(root: HTMLElement, pageHeight: number, margin = PAGE_MARGIN): number {
  const blocks = Array.from(root.querySelectorAll<HTMLElement>("[data-pdf-block]"));

  for (const block of blocks) {
    if (block.dataset.pdfShift) {
      block.style.marginTop = "";
      delete block.dataset.pdfShift;
    }
  }

  const offsetTop = (element: HTMLElement): number => {
    let top = 0;
    let node: HTMLElement | null = element;
    while (node && node !== root) {
      top += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
    return top;
  };

  blocks.forEach((block, index) => {
    const top = offsetTop(block);
    let bottom = top + block.offsetHeight;

    if (block.dataset.pdfBlock === "keep") {
      const next = blocks[index + 1];
      if (next) bottom = Math.max(bottom, offsetTop(next) + next.offsetHeight);
    }

    const height = bottom - top;
    const page = Math.floor(top / pageHeight);
    const pageTop = page * pageHeight;
    const pageContentBottom = pageTop + pageHeight - margin;

    let shift = 0;
    if (page > 0 && top < pageTop + margin) {
      // Landed in the top margin of a page: nudge it below the margin.
      shift = pageTop + margin - top;
    } else if (bottom > pageContentBottom && height <= pageHeight - margin * 2) {
      // Crosses the bottom margin and would fit on a fresh page: move it there.
      shift = pageTop + pageHeight + margin - top;
    }
    if (shift <= 0) return;

    const currentMargin = parseFloat(getComputedStyle(block).marginTop) || 0;
    block.style.marginTop = `${currentMargin + shift}px`;
    block.dataset.pdfShift = "1";
  });

  // Count pages from where the content ends, not from the root's height (which may be stretched
  // to a whole number of pages by the caller).
  const contentBottom = blocks.reduce(
    (max, block) => Math.max(max, offsetTop(block) + block.offsetHeight),
    0,
  );
  return Math.max(1, Math.ceil((contentBottom + margin) / pageHeight - 0.001));
}
