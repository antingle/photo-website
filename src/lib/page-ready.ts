/**
 * Runs `setup` for the current page right away (component scripts are modules,
 * so the HTML is already parsed), then again after every client-side navigation.
 * `setup` may return a cleanup function, which runs before the next setup.
 *
 * Why not `astro:page-load`? On the first page a visitor opens, Astro fires it
 * only after the window `load` event — i.e. after every image has downloaded.
 * On a slow phone connection that left the menu, lightbox and carousel dead for
 * seconds, and photo taps opened the raw image instead of the lightbox.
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
