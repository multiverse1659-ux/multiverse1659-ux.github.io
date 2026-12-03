// Media lives in public/media and is served as plain files (works on GitHub Pages).
// File names must match exactly - see public/media/README.md.
const media = (file: string) => ({ url: `${import.meta.env.BASE_URL}media/${file}` });

const mustang = media("mustang.png");
const raceCar = media("race-car.png");
const cave = media("cave.png");
const skyRoom = media("sky-room.png");
const scope = media("scope.png");
const scopeFront = media("scope-front.png");
const scopeSide = media("scope-side.png");
const chairVideo = media("chair.mp4");
const skyRoomVideo = media("sky-room.mp4");
const scopeVideo = media("scope.mp4");
const mustangVideo = media("mustang.mp4");
const portalVideo = media("portal.mp4");

export type MediaItem = { kind: "image" | "video"; src: string; label: string };

/**
 * One row of work. `layout` picks the shape of the row:
 *  "pair"  – tall card + square card, the second one dropped lower
 *  "wide"  – one big 16:9 card, centered
 *  "duo"   – two big 16:9 cards, stacked
 *  "split" – tall card on the left, two stacked cards on the right
 *  "stack" – two stacked cards on the left, tall card on the right
 *  "film"  – one big video shown at its own shape (aspect = width/height)
 */
export type MediaRow = {
  id: string;
  layout: "pair" | "wide" | "duo" | "split" | "stack" | "film";
  media: MediaItem[];
  aspect?: string;
  /** Sit close to the row above instead of the normal big gap. */
  tight?: boolean;
  /** Break out of the regular gallery width for a main video. */
  large?: boolean;
};

const img = (src: string, label: string): MediaItem => ({ kind: "image", src, label });
const vid = (src: string, label: string): MediaItem => ({ kind: "video", src, label });

export const rows: MediaRow[] = [
  // Images first
  { id: "cars", layout: "split", media: [img(raceCar.url, "Race car"), img(mustang.url, "Mustang light up"), img(cave.url, "Cave")] },
  { id: "scope-views", layout: "duo", media: [img(scopeFront.url, "Sci-Fi Scope front"), img(scopeSide.url, "Sci-Fi Scope side")] },
  { id: "scope", layout: "wide", tight: true, media: [img(scope.url, "Sci-Fi Scope")] },
  // Then the big videos
  { id: "scope-video", layout: "film", aspect: "1920/1080", tight: true, media: [vid(scopeVideo.url, "Sci-Fi Scope animation")] },
  { id: "mustang-video", layout: "film", aspect: "1920/1080", large: true, media: [vid(mustangVideo.url, "Mustang animation")] },
  { id: "sky-video", layout: "film", aspect: "1080/1920", media: [img(skyRoom.url, "Sky room"), vid(skyRoomVideo.url, "Sky room animation")] },
  { id: "chair-video", layout: "film", aspect: "1020/1002", media: [vid(chairVideo.url, "Chair animation")] },
  { id: "portal-video", layout: "film", aspect: "2520/1080", large: true, media: [vid(portalVideo.url, "Portal animation")] },
];
