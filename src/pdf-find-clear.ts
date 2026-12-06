/** The room kept between the find bar's bottom edge and the match below it, in pixels. */
export const FIND_MATCH_GAP = 12;

/**
 * Keeps the match in focus clear of the find bar. pdf.js scrolls a match to 50px below the top of the document's
 * scrolling container, and the find bar floats over that top edge taller than that, so the match it just found sat
 * under the bar. When the bar is open and covers the match, this scrolls the document down by what the bar covers
 * plus {@link FIND_MATCH_GAP}, and returns that many pixels; otherwise it does nothing and returns 0. Never moves a
 * match that is already clear, so a person's own scrolling is left alone.
 */
export function clearMatchOfFindBar(host: HTMLElement): number {
    const container = host.querySelector<HTMLElement>('#viewerContainer');
    const bar = host.querySelector<HTMLElement>('#findbar');
    const match = host.querySelector<HTMLElement>('.textLayer .highlight.selected');
    if (container === null || bar === null || match === null || bar.classList.contains('hidden')) return 0;
    const barBox = bar.getBoundingClientRect();
    if (barBox.height === 0) return 0;
    const matchBox = match.getBoundingClientRect();
    const covered = barBox.bottom + FIND_MATCH_GAP - matchBox.top;
    if (covered <= 0) return 0;
    const before = container.scrollTop;
    container.scrollTop = Math.max(0, before - covered);
    return before - container.scrollTop;
}
