/**
 * Moves the focus into the document once it has loaded: pdf.js's scrolling container, so the arrow keys, Page Down and
 * the find shortcut act on the document at once. A dialog that hosts the viewer focuses its first control when it
 * opens (its Download button); the document is what a person opened, so it takes the focus from there.
 *
 * Only from where the opening left it: the page body, a control inside the viewer, or one inside the dialog that holds
 * the viewer. Never from anywhere else on the page, and never from a field the person has started typing in (an
 * input, a text area, a select, editable content). Returns whether the focus moved.
 */
export function focusDocument(host: HTMLElement): boolean {
    const container = host.querySelector<HTMLElement>('#viewerContainer');
    if (container === null) return false;
    const doc = host.ownerDocument;
    const active = doc.activeElement;
    if (active instanceof HTMLElement && active !== doc.body) {
        const typing = active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement
            || active instanceof HTMLSelectElement || active.isContentEditable;
        if (typing) return false;
        const dialog = host.closest('dialog, [role="dialog"], [role="alertdialog"], .cdk-dialog-container');
        const ours = host.contains(active) || (dialog !== null && dialog.contains(active));
        if (!ours) return false;
    }
    if (!container.hasAttribute('tabindex')) container.tabIndex = -1;
    container.focus({ preventScroll: true });
    return doc.activeElement === container;
}
