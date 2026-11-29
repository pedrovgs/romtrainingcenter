import { Application } from 'pixi.js';

/** Create a transparent, pixel-crisp PixiJS canvas sized to its host element. */
export async function createPixiApplication(container: HTMLElement): Promise<Application> {
  const app = new Application();

  await app.init({
    resizeTo: container,
    resolution: Math.min(window.devicePixelRatio || 1, 2),
    autoDensity: true,
    antialias: false,
    backgroundAlpha: 0,
  });

  container.appendChild(app.canvas);
  return app;
}
