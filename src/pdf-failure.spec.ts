import { HttpErrorResponse } from '@angular/common/http';
import { pdfFailureOf } from './pdf-failure';

describe('what a person is told when a file does not show', () => {
    const of = (status: number) => pdfFailureOf(new HttpErrorResponse({ status, statusText: 'x', url: '/api/v1/document/preview.pdf?id=1' }));

    it('a converter that does not answer is worth asking again', () => {
        for (const status of [502, 503, 504, 429]) {
            expect(of(status).retry, String(status)).toBe(true);
            expect(of(status).words).toContain('download the file');
        }
    });

    it('a refusal, a missing file and a file that cannot be shown are not', () => {
        expect(of(403)).toEqual({ words: 'You may not open this file.', retry: false });
        expect(of(404)).toEqual({ words: 'The file is no longer there.', retry: false });
        expect(of(422).retry).toBe(false);
        expect(of(415).retry).toBe(false);
    });

    it('never shows an address, a status or a program error', () => {
        for (const failure of [of(0), of(403), of(404), of(415), of(422), of(500), of(503), pdfFailureOf(new Error('x is undefined')), pdfFailureOf(null)]) {
            expect(failure.words).not.toMatch(/http|api|[0-9]{3}|undefined|unknown/i);
        }
    });
});
