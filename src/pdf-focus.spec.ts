import { focusDocument } from './pdf-focus';

/** A viewer as pdf.js lays it out: a toolbar with buttons, and the scrolling container holding the pages. */
function viewer(): { host: HTMLElement; download: HTMLButtonElement; container: HTMLElement } {
    const host = document.createElement('div');
    host.innerHTML = '<button id="download">Download</button><input id="findInput"><div id="viewerContainer"><div class="page"></div></div>';
    document.body.appendChild(host);
    return {
        host,
        download: host.querySelector<HTMLButtonElement>('#download')!,
        container: host.querySelector<HTMLElement>('#viewerContainer')!,
    };
}

describe('opening a PDF puts the focus in the document', () => {
    it('takes the focus from the Download button the dialog gave it to', () => {
        const v = viewer();
        v.download.focus();
        expect(focusDocument(v.host)).toBeTrue();
        expect(document.activeElement).toBe(v.container);
        v.host.remove();
    });

    it('never takes it from a field the person has started typing in', () => {
        const v = viewer();
        const find = v.host.querySelector<HTMLInputElement>('#findInput')!;
        find.focus();
        expect(focusDocument(v.host)).toBeFalse();
        expect(document.activeElement).toBe(find);
        v.host.remove();
    });

    it('does nothing before the document is laid out', () => {
        const host = document.createElement('div');
        document.body.appendChild(host);
        expect(focusDocument(host)).toBeFalse();
        host.remove();
    });
});
