import { useCallback, useEffect, useRef, useState } from "react";
import { Music2, Volume1, Volume2, VolumeX } from "lucide-react";

/**
 * Background music for the whole site.
 *
 * - Put your audio files in public/media and describe them in TRACKS (they play one after another, on repeat).
 * - Browsers block sound until the visitor interacts with the page, so the music starts on the first click,
 *   tap or key press. A small button (bottom right) lets the visitor mute or unmute it. Hovering (or focusing) the
 *   button opens a volume slider and a card with the song name and cover. Mute and volume are remembered.
 * - While a video with sound is playing (the full-screen viewer), the music fades out. It fades back in when
 *   the video pauses, ends or is closed, unless the visitor muted it.
 */
type Track = { file: string; title: string; artist: string; cover: string };

const TRACKS: Track[] = [
  {
    file: "bg-music-1.m4a",
    title: "Music Sounds Better With You",
    artist: "Stardust, Benjamin Diamond, Alan Braxe, Thomas Bangalter",
    cover: "https://i.scdn.co/image/ab67616d0000b273b98afa12c212cbbda4f1799b",
  },
  {
    file: "bg-music-2.mp3",
    title: "Snowman (feat. Belinda)",
    artist: "Sia, Belinda",
    cover: "https://i.scdn.co/image/ab67616d0000b2737b1f082a5dfd7ebb3a473080",
  },
];
const DEFAULT_VOLUME = 0.35;
const FADE_MS = 600;
const STORAGE_KEY = "bgm-muted";
const VOLUME_KEY = "bgm-volume";

const trackUrl = (index: number) => `${import.meta.env.BASE_URL}media/${TRACKS[index]?.file}`;

/** Cover thumbnail; falls back to a music note if the image can't load. */
function Cover({ src }: { src: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true); // failed before React attached onError
  }, []);
  if (failed)
    return (
      <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-card text-muted-foreground">
        <Music2 className="size-5" />
      </div>
    );
  return <img ref={ref} src={src} alt="" width={48} height={48} referrerPolicy="no-referrer" onError={() => setFailed(true)} className="size-12 shrink-0 rounded-lg object-cover" />;
}

export function BackgroundMusic({ videoPlaying }: { videoPlaying: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeTimer = useRef<number | undefined>(undefined);
  const trackIndex = useRef(0);
  const failures = useRef(0);
  const volumeRef = useRef(DEFAULT_VOLUME);
  const [shown, setShown] = useState(0); // which track the card describes (the one that is loaded)
  const [wanted, setWanted] = useState<boolean | null>(null); // null until the saved choice is read
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  const [visible, setVisible] = useState(true);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [volumeControl, setVolumeControl] = useState(true); // false where the browser ignores audio.volume (iPhone)

  const desired = wanted === true && !videoPlaying && visible && available;

  const fadeTo = useCallback((target: number, then?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    window.clearInterval(fadeTimer.current);
    const start = audio.volume;
    const began = performance.now();
    fadeTimer.current = window.setInterval(() => {
      const t = Math.min(1, (performance.now() - began) / FADE_MS);
      audio.volume = Math.max(0, Math.min(1, start + (target - start) * t));
      if (t >= 1) {
        window.clearInterval(fadeTimer.current);
        then?.();
      }
    }, 40);
  }, []);

  const start = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    try {
      audio.volume = 0;
      await audio.play();
      fadeTo(volumeRef.current);
      return true;
    } catch {
      return false; // blocked until the visitor interacts, or the file is missing
    }
  }, [fadeTo]);

  const playNext = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    trackIndex.current = (trackIndex.current + 1) % TRACKS.length;
    audio.src = trackUrl(trackIndex.current);
    void audio.play().catch(() => {});
  }, []);

  // Setup: load the first track, read the saved choices, track tab visibility.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = TRACKS.length === 1;
    audio.src = trackUrl(0);
    try {
      setWanted(localStorage.getItem(STORAGE_KEY) !== "1");
      const saved = parseFloat(localStorage.getItem(VOLUME_KEY) ?? "");
      if (Number.isFinite(saved)) {
        volumeRef.current = Math.min(1, Math.max(0, saved));
        setVolume(volumeRef.current);
      }
    } catch {
      setWanted(true);
    }
    audio.volume = 0.5;
    setVolumeControl(audio.volume === 0.5);
    audio.volume = 0;
    const onVisibility = () => setVisible(document.visibilityState === "visible");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearInterval(fadeTimer.current);
    };
  }, []);

  // Play or fade out whenever what we want changes.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (desired) {
      void start();
    } else if (!audio.paused) {
      fadeTo(0, () => audio.pause());
    }
  }, [desired, start, fadeTo]);

  // If the browser blocked autoplay, start on the first real interaction.
  useEffect(() => {
    if (!desired || playing) return;
    const events = ["pointerup", "click", "keydown", "touchend"] as const;
    const onGesture = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("[data-bgm-toggle]")) return; // the button handles itself
      void start().then((ok) => {
        if (ok) events.forEach((name) => window.removeEventListener(name, onGesture));
      });
    };
    events.forEach((name) => window.addEventListener(name, onGesture));
    return () => events.forEach((name) => window.removeEventListener(name, onGesture));
  }, [desired, playing, start]);

  const save = (key: string, value: string) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* private mode: choice just isn't remembered */
    }
  };

  const changeVolume = (next: number) => {
    volumeRef.current = next;
    setVolume(next);
    save(VOLUME_KEY, String(next));
  };

  const onToggle = () => {
    if (wanted && !playing && !videoPlaying) {
      void start(); // waiting for the first interaction: this tap is it
      return;
    }
    const next = !wanted;
    if (next && volumeRef.current === 0) changeVolume(DEFAULT_VOLUME); // unmuting at 0% would stay silent
    setWanted(next);
    save(STORAGE_KEY, next ? "0" : "1");
  };

  const onSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(e.target.value) / 100;
    changeVolume(next);
    if (!wanted) {
      setWanted(true); // moving the slider turns the music back on
      save(STORAGE_KEY, "0");
    }
    const audio = audioRef.current;
    // Only touch the live volume while music should be playing, so a fade-out for a video is never interrupted.
    if (audio && desired) {
      window.clearInterval(fadeTimer.current);
      audio.volume = next;
    }
  };

  const on = wanted === true;
  const muted = !on || volume === 0;
  const Icon = muted ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const track = TRACKS[shown] ?? TRACKS[0];
  const status = !on ? "Music off" : videoPlaying ? "Paused while video plays" : playing ? "Now playing" : "Paused";
  const label = !on ? "Turn background music on" : playing ? "Mute background music" : "Play background music";

  return (
    <>
      <audio
        ref={audioRef}
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onCanPlay={() => {
          failures.current = 0; // a file loaded fine, so earlier misses do not add up
          setShown(trackIndex.current);
        }}
        onEnded={playNext}
        onError={() => {
          failures.current += 1;
          if (failures.current >= TRACKS.length) setAvailable(false);
          else playNext();
        }}
      />
      {available && track && (
        <div
          className="group fixed bottom-5 right-5 z-30 flex flex-row-reverse items-center rounded-full border border-border bg-background/70 backdrop-blur transition-colors focus-within:border-accent hover:border-accent"
          style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          <button
            type="button"
            data-bgm-toggle
            onClick={onToggle}
            aria-label={`${label}. ${track.title}`}
            aria-pressed={on}
            className={`rounded-full p-3 transition-colors hover:text-accent ${on && !playing && !videoPlaying ? "animate-pulse" : ""}`}
          >
            <Icon className="size-5" />
          </button>
          {volumeControl && (
            <div className="w-0 overflow-hidden py-1 opacity-0 transition-[width,opacity] duration-300 group-focus-within:w-32 group-focus-within:opacity-100 group-hover:w-32 group-hover:opacity-100">
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={Math.round((on ? volume : 0) * 100)}
                onChange={onSlider}
                aria-label="Background music volume"
                aria-valuetext={`${Math.round((on ? volume : 0) * 100)} percent`}
                className="ml-4 mr-1 block w-24 cursor-pointer accent-accent"
              />
            </div>
          )}
          {/* Song card: appears above the button while hovering or focusing it. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-full right-0 mb-3 flex w-72 translate-y-1 items-center gap-3 rounded-2xl border border-border bg-background/90 p-3 opacity-0 backdrop-blur transition-[opacity,transform] duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Cover key={track.cover} src={track.cover} />
            <div className="min-w-0 flex-1">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{status}</p>
              <p className="line-clamp-2 text-sm font-semibold leading-snug">{track.title}</p>
              <p className="line-clamp-2 text-xs text-muted-foreground">{track.artist}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
