import { FIND_MATCH_GAP, clearMatchOfFindBar } from './pdf-find-clear';

/** A viewer as pdf.js lays it out: the find bar over the top of the scrolling container, a match in a text layer. */
function viewer(barBottom: number, matchTop: number, scrollTop: number, barHidden = false): { host: HTMLElement; container: HTMLElement } {
    const host = document.createElement('div');
    host.innerHTML = `<div id="findbar" class="findbar${barHidden ? ' hidden' : ''}"></div>`
        + '<div id="viewerContainer"><div class="page"><div class="textLayer"><span class="highlight selected">warehouse</span></div></div></div>';
    document.body.appendChild(host);
    const container = host.querySelector<HTMLElement>('#viewerContainer')!;
    container.style.height = '200px';
    container.style.overflow = 'auto';
    (container.firstElementChild as HTMLElement).style.height = '2000px';
    container.scrollTop = scrollTop;
    const rect = (top: number, height: number): DOMRect => ({ top, bottom: top + height, height, left: 0, right: 100, width: 100, x: 0, y: top, toJSON: () => ({}) }) as DOMRect;
    host.querySelector<HTMLElement>('#findbar')!.getBoundingClientRect = () => rect(barBottom - 40, barHidden ? 0 : 40);
    host.querySelector<HTMLElement>('.highlight')!.getBoundingClientRect = () => rect(matchTop, 18);
    return { host, container };
}

describe('the match in focus stays clear of the find bar', () => {
    it('scrolls a match the bar covers down to just below the bar', () => {
        const { host, container } = viewer(180, 150, 500);
        const moved = clearMatchOfFindBar(host);
        expect(moved).toBe(180 + FIND_MATCH_GAP - 150);
        expect(container.scrollTop).toBe(500 - moved);
        host.remove();
    });

    it('leaves a match that is already clear, and a closed find bar, alone', () => {
        const clear = viewer(180, 260, 500);
        expect(clearMatchOfFindBar(clear.host)).toBe(0);
        expect(clear.container.scrollTop).toBe(500);
        clear.host.remove();
        const closed = viewer(180, 150, 500, true);
        expect(clearMatchOfFindBar(closed.host)).toBe(0);
        expect(closed.container.scrollTop).toBe(500);
        closed.host.remove();
    });

    it('does nothing before there is a match', () => {
        const { host, container } = viewer(180, 150, 500);
        host.querySelector('.highlight')!.remove();
        expect(clearMatchOfFindBar(host)).toBe(0);
        expect(container.scrollTop).toBe(500);
        host.remove();
    });
});
