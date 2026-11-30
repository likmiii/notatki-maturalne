import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import App from './App';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe('Maturoza UI routes & flows', () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    localStorage.clear();
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  const renderAt = async (path: string) => {
    await act(async () => {
      root.unmount();
    });
    root = createRoot(container);
    window.history.pushState({}, '', path);
    await act(async () => {
      root.render(<App />);
    });
  };

  it('renders Start screen with 6 Chemizm zycia topics', async () => {
    await renderAt('/');
    expect(container.textContent).toContain('Maturoza');
    expect(container.textContent).toContain('Chemizm życia');
    expect(container.textContent).toContain('Skład chemiczny');
    expect(container.textContent).toContain('Kwasy nukleinowe');
  });

  it('renders TopicStudyPage with SVG diagrams including IV-rzedowa and denaturation', async () => {
    await renderAt('/temat/04-bialka');
    const svgs = container.querySelectorAll('svg[role="img"]');
    expect(svgs.length).toBe(2);
    expect(container.textContent).toContain('IV-rzędowa');
    expect(container.textContent).toContain('Koagulacja (wysalanie)');
  });

  it('renders Nucleic acids topic (I.2.4) and Starch experiment (I.2.1)', async () => {
    await renderAt('/temat/06-kwasy-nukleinowe');
    expect(container.querySelectorAll('svg[role="img"]').length).toBe(1);
    expect(container.textContent).toContain('Wiązanie fosfodiestrowe');

    await renderAt('/temat/03-weglowodany');
    expect(container.querySelectorAll('svg[role="img"]').length).toBe(2);
    expect(container.textContent).toContain('płynem Lugola');
  });

  it('renders Tasks, Flashcards, Curriculum, Cheat sheet and Auth page', async () => {
    await renderAt('/zadania');
    expect(container.textContent).toContain('Zadania maturalne');

    await renderAt('/fiszki');
    expect(container.textContent).toContain('Fiszki');
    expect(container.textContent).toContain('Do powtórki teraz: 30');

    await renderAt('/podstawa');
    expect(container.textContent).toContain('Podstawa programowa 2027');

    await renderAt('/sciaga');
    expect(container.textContent).toContain('Ściąga na maturę');

    await renderAt('/konto');
    expect(container.textContent).toContain('Twoje konto');
    expect(container.textContent).toContain('Kontynuuj przez Google');
  });

  it('renders Spajk mascot, mobile Więcej sheet links, and diagram occlusion toggle', async () => {
    await renderAt('/');
    expect(container.textContent).toContain('Spajk');

    const moreBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Więcej')
    );
    expect(moreBtn).toBeTruthy();
    await act(async () => {
      moreBtn!.click();
    });
    expect(container.textContent).toContain('Podstawa 2027');
    expect(container.textContent).toContain('Ściąga i tablice');

    await renderAt('/temat/01-sklad-chemiczny');
    const clozeBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Tryb zakrywania etykiet')
    );
    expect(clozeBtn).toBeTruthy();
    await act(async () => {
      clozeBtn!.click();
    });
    expect(container.textContent).toContain('[ ? odsłoń ]');
  });
});
