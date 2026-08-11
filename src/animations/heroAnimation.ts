const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';
export const FRAME_PATH = base + "images/animation/";
export const FRAME_PREFIX = "ezgif-frame-";
export const FRAME_COUNT = 159;
export const FRAME_EXTENSION = "png";

export function getFrameUrl(index: number) {
  // Index is 0-239, files are 001-240
  const paddedIndex = String(index + 1).padStart(3, "0");
  return `${FRAME_PATH}${FRAME_PREFIX}${paddedIndex}.${FRAME_EXTENSION}`;
}

export function getFrameIndex(progress: number, frameCount: number) {
  return Math.min(
    frameCount - 1,
    Math.floor(progress * (frameCount - 1))
  );
}

export function preloadImages(
  frameCount: number,
  onProgress: (loaded: number) => void,
  onComplete: (images: HTMLImageElement[]) => void
) {
  const images: HTMLImageElement[] = [];
  let loadedCount = 0;

  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = getFrameUrl(i);
    
    img.onload = () => {
      loadedCount++;
      images[i] = img;
      onProgress(loadedCount);
      if (loadedCount === frameCount) {
        onComplete(images);
      }
    };
    
    img.onerror = () => {
      loadedCount++;
      images[i] = img;
      onProgress(loadedCount);
      if (loadedCount === frameCount) {
        onComplete(images);
      }
    };
  }
}
