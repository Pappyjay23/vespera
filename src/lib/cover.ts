export const HERO_STILL = {
  src: "/stills/hero-master.webp",
  width: 2688,
  height: 1512,
} as const;

export const SILHOUETTE_STILL = {
  src: "/stills/silhouette.webp",
  width: 2688,
  height: 1512,
} as const;

export type CoverMetrics = {
  scale: number;
  width: number;
  height: number;
  x: number;
  y: number;
};

export function getCoverMetrics(
  containerWidth: number,
  containerHeight: number,
  imageWidth: number,
  imageHeight: number,
  focalX = 0.62,
  focalY = 0.5
): CoverMetrics {
  const scale = Math.max(
    containerWidth / imageWidth,
    containerHeight / imageHeight
  );
  const width = imageWidth * scale;
  const height = imageHeight * scale;

  return {
    scale,
    width,
    height,
    x: (containerWidth - width) * focalX,
    y: (containerHeight - height) * focalY,
  };
}

export function getFocalX(viewportWidth: number) {
  /*
   * The bottle sits around 70% of the source width. A 62% cover focal
   * keeps the final composition balanced on desktop, while narrower
   * viewports need a stronger right bias to avoid clipping it.
   */
  return viewportWidth < 1024 ? 0.76 : 0.62;
}

export function getCoverPoint(
  containerWidth: number,
  containerHeight: number,
  imageWidth: number,
  imageHeight: number,
  normalizedX: number,
  normalizedY: number,
  focalX = 0.62,
  focalY = 0.5
) {
  const metrics = getCoverMetrics(
    containerWidth,
    containerHeight,
    imageWidth,
    imageHeight,
    focalX,
    focalY
  );

  return {
    x: metrics.x + normalizedX * metrics.width,
    y: metrics.y + normalizedY * metrics.height,
  };
}
