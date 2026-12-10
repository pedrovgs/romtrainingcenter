import { AnimatedSprite, Assets, Spritesheet, Texture } from 'pixi.js';
import { createPixiApplication } from './pixi';

const animationFolders = ['fer_squat_snatch', 'fran_clean_and_jerk', 'ale_training'] as const;
const animationFrameDurationByFolder: Record<(typeof animationFolders)[number], number> = {
  fer_squat_snatch: 1000 / 30,
  fran_clean_and_jerk: 1000 / 30,
  ale_training: 1000 / 12,
};
// Ale's source character fills more of its 180x320 frame than the existing cutouts.
const animationScaleByFolder: Record<(typeof animationFolders)[number], number> = {
  fer_squat_snatch: 1,
  fran_clean_and_jerk: 1,
  ale_training: 0.9,
};
const animationFrames = new Map<string, Promise<Texture[]>>();
const animationBaseByFolder = new Map<string, string>();
let application: Awaited<ReturnType<typeof createPixiApplication>> | undefined;
let applicationContainer: HTMLElement | undefined;
let animationQueue = Promise.resolve();
let nextAnimationIndex: number | undefined;

async function setAnimationVisible(container: HTMLElement, visible: boolean): Promise<void> {
  if (container.classList.contains('is-visible') === visible) return;
  container.setAttribute('aria-hidden', String(!visible));

  if (visible) {
    container.classList.toggle('is-visible', true);
    await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
    return;
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    container.classList.toggle('is-visible', false);
    return;
  }

  await new Promise<void>((resolve) => {
    const finish = () => {
      window.clearTimeout(timeout);
      container.removeEventListener('transitionend', onTransitionEnd);
      resolve();
    };
    const onTransitionEnd = (event: TransitionEvent) => {
      if (event.target === container && event.propertyName === 'opacity') finish();
    };
    const timeout = window.setTimeout(finish, 450);

    container.addEventListener('transitionend', onTransitionEnd);
    container.classList.toggle('is-visible', false);
  });
}

function loadAnimationFrames(folder: string): Promise<Texture[]> {
  let framesPromise = animationFrames.get(folder);
  if (!framesPromise) {
    const assetBase = animationBaseByFolder.get(folder) ?? '';
    framesPromise = (async () => {
      const response = await fetch(`${assetBase}${folder}/spritesheet.json`);
      if (!response.ok) throw new Error(`Could not load animation sheet (${response.status}).`);
      const sheetData = await response.json();
      const texture = await Assets.load<Texture>(`${assetBase}${folder}/spritesheet.webp`);
      const sheet = new Spritesheet(texture, sheetData);
      await sheet.parse();

      const frames = sheet.animations.gemini;
      if (!frames?.length) throw new Error('The animation spritesheet has no frames.');
      return frames;
    })();
    animationFrames.set(folder, framesPromise);
    framesPromise.catch(() => animationFrames.delete(folder));
  }
  return framesPromise;
}

async function playRandomHeroAnimation(container: HTMLElement, repetitions: number): Promise<void> {
  const animationIndex = nextAnimationIndex ?? Math.floor(Math.random() * animationFolders.length);
  const folder = animationFolders[animationIndex];
  nextAnimationIndex = (animationIndex + 1) % animationFolders.length;
  const assetBase = container.dataset.animationBase ?? '';
  animationBaseByFolder.set(folder, assetBase);
  let sprite: AnimatedSprite | undefined;

  if (!application || applicationContainer !== container) {
    application?.destroy({ removeView: true }, { children: true });
    application = await createPixiApplication(container);
    applicationContainer = container;
  }

  try {
    const frames = await loadAnimationFrames(folder);
    sprite = new AnimatedSprite(frames.map((texture) => ({ texture, time: animationFrameDurationByFolder[folder] })));
    const scale = Math.min(application.screen.width / 180, application.screen.height / 320);
    sprite.anchor.set(0.5);
    sprite.position.set(application.screen.width / 2, application.screen.height / 2);
    sprite.scale.set(scale * animationScaleByFolder[folder]);
    sprite.loop = true;
    application.stage.addChild(sprite);
    await setAnimationVisible(container, true);
    await new Promise<void>((resolve) => {
      let completedLoops = 0;
      sprite!.onLoop = () => {
        completedLoops += 1;
        if (completedLoops < repetitions) return;
        sprite!.stop();
        resolve();
      };
      sprite!.play();
    });
    await setAnimationVisible(container, false);
    sprite.destroy();
    sprite = undefined;
  } catch (error) {
    await setAnimationVisible(container, false);
    sprite?.destroy();
    application?.destroy({ removeView: true }, { children: true });
    application = undefined;
    applicationContainer = undefined;
    throw error;
  }
}

/** Queue one-shot animations so new triggers never restart in-progress playback. */
export function queueHeroTileAnimation(container: HTMLElement, repetitions = 1): Promise<void> {
  animationQueue = animationQueue
    .then(() => playRandomHeroAnimation(container, Math.max(1, Math.floor(repetitions))))
    .catch((error: unknown) => {
      console.error('Could not play the hero animation.', error);
    });
  return animationQueue;
}
