import { pdfDefaultOptions } from 'ngx-extended-pdf-viewer';

/**
 * What a PDF may DO in this viewer, pinned rather than left to the library's defaults.
 *
 * ngx-extended-pdf-viewer bundles its own pdf.js. Its defaults leave scripting off but XFA ON, and a default
 * is one release away from changing. A PDF opened here may be anyone's upload, so nothing in it runs:
 *
 *  - `enableScripting`: the document's JavaScript (actions, field calculations, `app.alert`...) does not run;
 *  - `enableOpenActionJavaScript`, `enableCatalogAAJavaScript`: nor the scripts a document asks to run on open;
 *  - `enableXfa`: XFA forms are not rendered. A PDF that is only an XFA form shows its fallback page, or
 *    nothing. Rendering XFA again is a new decision, not a setting to flip.
 */
export const PDF_SAFETY_OPTIONS = {
    enableScripting: false,
    enableOpenActionJavaScript: false,
    enableCatalogAAJavaScript: false,
    enableXfa: false,
} as const;

/**
 * No annotation editing. pdf.js's editor (free text, image, drawing, highlight, signature, comment, eraser) is off
 * itself, not only its buttons, so no shortcut or text-selection popup starts an edit either. An edit made here
 * cannot yet be saved back to the files with their versions, so it would be lost on closing; turning editing on
 * again is a new decision. `-1` is pdf.js's `AnnotationEditorType.DISABLE`.
 */
export const PDF_EDITING_OPTIONS = {
    annotationEditorMode: -1,
} as const;

/** Writes {@link PDF_SAFETY_OPTIONS} and {@link PDF_EDITING_OPTIONS} over the viewer's defaults; idempotent. */
export function pinPdfSafetyOptions(): void {
    Object.assign(pdfDefaultOptions, PDF_SAFETY_OPTIONS, PDF_EDITING_OPTIONS);
}
