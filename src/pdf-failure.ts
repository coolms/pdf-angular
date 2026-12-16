import { HttpErrorResponse } from '@angular/common/http';

/** What a person is told when a file does not show: why, as far as they can act on it, and whether asking again can help. */
export interface PdfFailure {
    readonly words: string;
    readonly retry: boolean;
}

/**
 * Words for a file that did not show, by the answer's status. A preview of an office file is made by a converter, which can
 * be busy or down for a while, so that is worth asking again; a refusal or a missing file is not.
 */
export function pdfFailureOf(err: unknown): PdfFailure {
    const status = err instanceof HttpErrorResponse ? err.status : -1;
    switch (status) {
        case 0:
            return { words: 'The server could not be reached. Check your connection and try again.', retry: true };
        case 403:
            return { words: 'You may not open this file.', retry: false };
        case 404:
        case 410:
            return { words: 'The file is no longer there.', retry: false };
        case 415:
        case 422:
            return { words: 'This file cannot be shown here. Download it to open it in its own program.', retry: false };
        case 429:
        case 502:
        case 503:
        case 504:
            return { words: 'The preview is not ready right now. Try again in a moment, or download the file.', retry: true };
        default:
            return { words: 'The file could not be shown. Try again, or download it.', retry: true };
    }
}
