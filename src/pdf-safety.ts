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
 * No annotation editing. With every editor button gone (the viewer's `showEditorButtons`), pdf.js starts with no
 * editing tool active (`annotationEditorMode` 0, `AnnotationEditorType.NONE`), and the ways into an edit that need no
 * button are off too: the highlight button that floats over selected text, the signature editor and comments. An edit
 * made here cannot yet be saved back to the files with their versions, so it would be lost on closing; turning
 * editing on again is a new decision.
 *
 * Not `-1` (`AnnotationEditorType.DISABLE`): the viewer still switches editor modes as it sets up, pdf.js then throws
 * "The AnnotationEditor is not enabled", and the find bar never opens (measured with 32.0.2).
 */
export const PDF_EDITING_OPTIONS = {
    annotationEditorMode: 0,
    enableHighlightFloatingButton: false,
    enableSignatureEditor: false,
    enableComment: false,
} as const;

/** Writes {@link PDF_SAFETY_OPTIONS} and {@link PDF_EDITING_OPTIONS} over the viewer's defaults; idempotent. */
export function pinPdfSafetyOptions(): void {
    Object.assign(pdfDefaultOptions, PDF_SAFETY_OPTIONS, PDF_EDITING_OPTIONS);
}
