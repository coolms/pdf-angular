/**
 * Moves the focus into the document once it has loaded: pdf.js's scrolling container, so the arrow keys, Page Down and
 * the find shortcut act on the document at once. A dialog that hosts the viewer focuses its first control when it
 * opens (its Download button); the document is what a person opened, so it takes the focus from there. Never taken
 * from a field the person has started typing in. Returns whether the focus moved.
 */
export function focusDocument(host: HTMLElement): boolean {
    const container = host.querySelector<HTMLElement>('#viewerContainer');
    if (container === null) return false;
    const active = host.ownerDocument.activeElement;
    if (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement || active instanceof HTMLSelectElement) return false;
    if (!container.hasAttribute('tabindex')) container.tabIndex = -1;
    container.focus({ preventScroll: true });
    return host.ownerDocument.activeElement === container;
}
