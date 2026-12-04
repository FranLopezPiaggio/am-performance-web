// Selección fija y curada: la grilla de showroom es la misma en cada visita
// (antes elegía fotos al azar por carga, rompiendo la consistencia visual).
export const SHOWROOM_IMAGES = {
  space: '/img/frames/video-1/frame-038.jpg',
  info: '/img/frames/video-3/frame-044.jpg',
  gallery: [
    '/img/frames/video-4/frame-012.jpg',
    '/img/frames/video-4/frame-030.jpg',
    '/img/frames/video-1/frame-036.jpg',
    '/img/frames/video-1/frame-084.jpg',
    '/img/frames/video-2/frame-009.jpg',
    '/img/frames/video-2/frame-024.jpg',
    '/img/frames/video-3/frame-018.jpg',
    '/img/frames/video-3/frame-052.jpg',
  ],
  video: '/vid/clips/video-1/clip-1.mp4',
} as const;

export function useShowroomImages() {
  return SHOWROOM_IMAGES;
}
