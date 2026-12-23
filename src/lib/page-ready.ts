/**
 * Runs `setup` for the current page right away (component scripts are modules,
 * so the HTML is already parsed), then again after every client-side navigation.
 * `setup` may return a cleanup function, which runs before the next setup.
 *
 * Not `astro:page-load`: on the first page view it waits for every image to
 * download, which leaves the menu, lightbox and carousel dead on slow phones.
 */
export function onPageReady(setup: () => (() => void) | void): void {
  let cleanup: (() => void) | void;
  const run = () => {
    cleanup?.();
    cleanup = setup();
  };
  run();
  document.addEventListener("astro:after-swap", run);
}
