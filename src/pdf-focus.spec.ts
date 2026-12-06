import { focusDocument } from './pdf-focus';

/**
 * A viewer as pdf.js lays it out (a toolbar, a find field, the scrolling container), inside a dialog whose header has
 * the Download button, on a page that has a button of its own.
 */
function page(): { root: HTMLElement; host: HTMLElement; download: HTMLButtonElement; outside: HTMLButtonElement; container: HTMLElement } {
    const root = document.createElement('div');
    root.innerHTML = '<button id="outside">Elsewhere</button>'
        + '<div role="dialog"><header><button id="download">Download</button></header>'
        + '<div class="host"><button id="zoomIn">Zoom in</button><input id="findInput"><div id="note" contenteditable="true"></div>'
        + '<div id="viewerContainer"><div class="page"></div></div></div></div>';
    document.body.appendChild(root);
    return {
        root,
        host: root.querySelector<HTMLElement>('.host')!,
        download: root.querySelector<HTMLButtonElement>('#download')!,
        outside: root.querySelector<HTMLButtonElement>('#outside')!,
        container: root.querySelector<HTMLElement>('#viewerContainer')!,
    };
}

describe('opening a PDF puts the focus in the document', () => {
    it('takes the focus from the Download button the dialog gave it to', () => {
        const p = page();
        p.download.focus();
        expect(focusDocument(p.host)).toBeTrue();
        expect(document.activeElement).toBe(p.container);
        p.root.remove();
    });

    it('takes it from the page body and from a control inside the viewer', () => {
        const p = page();
        (document.activeElement as HTMLElement | null)?.blur();
        expect(focusDocument(p.host)).withContext('the body').toBeTrue();
        p.host.querySelector<HTMLButtonElement>('#zoomIn')!.focus();
        expect(focusDocument(p.host)).withContext('a viewer button').toBeTrue();
        p.root.remove();
    });

    it('takes it from a control in a native dialog element that holds the viewer', () => {
        const root = document.createElement('div');
        root.innerHTML = '<dialog open><button id="download">Download</button>'
            + '<div class="host"><div id="viewerContainer"></div></div></dialog>';
        document.body.appendChild(root);
        root.querySelector<HTMLButtonElement>('#download')!.focus();
        expect(focusDocument(root.querySelector<HTMLElement>('.host')!)).toBeTrue();
        expect(document.activeElement).toBe(root.querySelector('#viewerContainer'));
        root.remove();
    });

    it('leaves a button elsewhere on the page with the focus it has', () => {
        const p = page();
        p.outside.focus();
        expect(focusDocument(p.host)).toBeFalse();
        expect(document.activeElement).toBe(p.outside);
        p.root.remove();
    });

    it('never takes it from a field the person has started typing in, editable content included', () => {
        const p = page();
        const find = p.host.querySelector<HTMLInputElement>('#findInput')!;
        find.focus();
        expect(focusDocument(p.host)).toBeFalse();
        expect(document.activeElement).toBe(find);
        const note = p.host.querySelector<HTMLElement>('#note')!;
        note.focus();
        expect(focusDocument(p.host)).toBeFalse();
        expect(document.activeElement).toBe(note);
        p.root.remove();
    });

    it('does nothing before the document is laid out', () => {
        const host = document.createElement('div');
        document.body.appendChild(host);
        expect(focusDocument(host)).toBeFalse();
        host.remove();
    });
});
