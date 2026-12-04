import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Instagram, Mail, MessageCircle, X, ChevronLeft, ChevronRight, ArrowDown } from "lucide-react";
import { ScrambleText } from "@/components/ScrambleText";
import { BackgroundMusic } from "@/components/BackgroundMusic";
import { rows, type MediaItem, type MediaRow } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ayush — 3D Artist & Video Editor" },
      { name: "description", content: "3D renders, animation and color-graded edits made with Blender and DaVinci Resolve." },
      { property: "og:title", content: "Ayush — 3D Artist & Video Editor" },
      { property: "og:description", content: "3D renders, animation and color-graded edits." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/multiverse_zero/", Icon: Instagram },
  { label: "Email", href: "mailto:multiverse1659@gmail.com", Icon: Mail },
  { label: "Discord", href: "https://discord.com/users/1520002874220740702", Icon: MessageCircle },
];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setShown(true), { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

function Marquee({ text }: { text: string }) {
  // Same effect as AYUSH / ABOUT ME: reveal on first view, then letters react to the cursor.
  const row = Array.from({ length: 4 }, (_, i) => (
    <span key={i} className="flex shrink-0 items-center gap-10 pr-10">
      <ScrambleText text={text} duration={1600} radius={200} />
      <span className="inline-block size-3 bg-foreground" aria-hidden />
    </span>
  ));
  return (
    <div className="marquee-fade overflow-hidden border-y border-border py-6">
      <div className="flex w-max animate-marquee font-display text-4xl font-extrabold uppercase tracking-normal md:text-6xl">
        <div className="flex shrink-0">{row}</div>
        <div className="flex shrink-0" aria-hidden="true">{row}</div>
      </div>
    </div>
  );
}

function Index() {
  const [viewer, setViewer] = useState<{ items: MediaItem[]; index: number } | null>(null);
  // True while a video with sound plays in the viewer: the background music stays off meanwhile.
  const [videoPlaying, setVideoPlaying] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = (items: MediaItem[], index: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setViewer({ items, index });
  };
  const close = useCallback(() => {
    setViewer(null);
    setVideoPlaying(false);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => {
      setVideoPlaying(false);
      setViewer((v) => (v ? { ...v, index: (v.index + d + v.items.length) % v.items.length } : v));
    },
    [],
  );

  useEffect(() => {
    if (!viewer) return;
    closeBtn.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [viewer, close, step]);

  const current = viewer ? viewer.items[viewer.index] : undefined;

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <header className="sticky top-0 z-40 grid grid-cols-[1fr_auto_1fr] items-center border-b border-border bg-header/90 px-5 py-6 backdrop-blur md:px-10 md:py-10">
        <nav className="hidden gap-6 text-xs uppercase tracking-widest text-muted-foreground md:flex">
          <a href="#work" className="hover:text-foreground">Work</a>
          <a href="#about" className="hover:text-foreground">About</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </nav>
        <a href="#top" className="col-start-2 font-display text-2xl font-extrabold tracking-wide md:text-2xl">
          AYUSH
        </a>
        <div className="col-start-3 flex justify-end gap-4">
          {socials.map(({ label, href, Icon }) => (
            <a key={label} href={href} aria-label={label} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" className="text-muted-foreground hover:text-foreground">
              <Icon className="size-4" />
            </a>
          ))}
        </div>
      </header>

      <main id="top">
        <section className="relative flex min-h-[85svh] flex-col items-center justify-center px-6 text-center">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] backdrop-blur"><span className="size-2 rounded-full bg-accent shadow-[0_0_0_3px_color-mix(in_oklab,var(--accent)_25%,transparent)]" />3D Artist · Video Editor</p>
          <h1 className="font-display text-8xl font-black uppercase leading-[0.9] tracking-tight md:text-[11rem]"><ScrambleText text="AYUSH" duration={1400} /></h1>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground md:text-xl">
            Visual storytelling through 3D art, seamless edits and polished color grading.
          </p>
          <a href="#work" className="mt-10 inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm hover:border-accent hover:text-accent">
            Explore work <ArrowDown className="size-4" />
          </a>
        </section>

        <Marquee text="Blender + DaVinci Resolve Workflow" />

        <section id="work" className="mx-auto max-w-6xl px-5 py-24">
          <div className="space-y-16 md:space-y-28">
            {rows.map((row) => (
              <Reveal key={row.id} className={row.tight ? "-mt-8 md:-mt-20" : ""}>
                <WorkRow row={row} onOpen={open} />
              </Reveal>
            ))}
          </div>
        </section>

        <section id="about" className="border-t border-border px-6 py-28">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-5xl font-extrabold uppercase md:text-6xl"><ScrambleText text="About " /><ScrambleText text="me" /></h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
              Hi, I'm Ayush. I am a 3D Artist and Video Editor with a passion for visual storytelling and color grading.
              With 2 years of Blender experience, I specialize in bringing creative concepts to life through 3D art and
              design. I utilize a streamlined workflow combining Blender and DaVinci Resolve to craft high-quality
              visuals, seamless edits, and polished color grading for every project.
            </p>
          </Reveal>
        </section>

        <Marquee text="3D Art • Animation • Video Editing • Color Grading" />

        <section id="contact" className="px-6 py-32 text-center">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em]"><span className="size-2 rounded-full bg-accent" />Available for collaborations</p>
            <h2 className="mt-6 font-display text-5xl font-extrabold uppercase leading-none md:text-8xl">
              <ScrambleText text="Let's build something" />
              <br />
              <ScrambleText text="unreal." />
            </h2>
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 hover:border-accent hover:text-accent">
                  <Icon className="size-4" /> {label}
                </a>
              ))}
            </div>
          </Reveal>
        </section>

        <footer className="border-t border-border px-6 py-8 text-center text-xs uppercase tracking-widest text-muted-foreground">
          © {new Date().getFullYear()} Ayush
        </footer>
      </main>

      <BackgroundMusic videoPlaying={videoPlaying} />

      {viewer && current && (
        <div role="dialog" aria-modal="true" aria-label="Media viewer" className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4" onClick={close}>
          <button ref={closeBtn} type="button" onClick={close} aria-label="Close viewer" className="absolute right-5 top-5 rounded-full border border-border p-2 hover:border-accent">
            <X className="size-5" />
          </button>
          {viewer.items.length > 1 && (
            <>
              <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-4 rounded-full border border-border p-3 hover:border-accent">
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-4 rounded-full border border-border p-3 hover:border-accent">
                <ChevronRight className="size-5" />
              </button>
            </>
          )}
          <figure className="flex max-h-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            {current.kind === "video" ? (
              <video key={current.src} src={current.src} controls autoPlay playsInline onPlay={() => setVideoPlaying(true)} onPause={() => setVideoPlaying(false)} onEnded={() => setVideoPlaying(false)} className="max-h-[80vh] w-auto" />
            ) : (
              <img key={current.src} src={current.src} alt={current.label} className="max-h-[80vh] w-auto object-contain" />
            )}
            <figcaption className="mt-4 text-sm uppercase tracking-widest text-muted-foreground">{current.label}</figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}

/** A row of media with no heading: the shape comes from the row's layout. */
function WorkRow({ row, onOpen }: { row: MediaRow; onOpen: (items: MediaItem[], index: number) => void }) {
  const m = row.media;

  if (row.layout === "film") {
    if (!m.length) return null;
    const tall = (row.aspect ?? "16/9").split("/").map(Number).reduce((w, h) => w / h) < 1;
    const width = m.length > 1 ? (tall ? "max-w-4xl" : "max-w-6xl") : tall ? "max-w-md" : "max-w-6xl";
    const large = row.large ? "relative left-1/2 w-[calc(100vw-2.5rem)] max-w-[1800px] -translate-x-1/2" : width;
    return (
      <div className={`mx-auto grid gap-4 ${m.length > 1 ? "sm:grid-cols-2" : ""} ${large}`}>
        {m.map((item, i) => (
          <button key={item.src} type="button" onClick={() => onOpen(m, i)} aria-label={`Open ${item.label}`} className="group relative block w-full overflow-hidden bg-card" style={{ aspectRatio: row.aspect }}>
            {item.kind === "video" ? (
              <video src={item.src} muted loop autoPlay playsInline preload="metadata" className="h-full w-full object-cover" />
            ) : (
              <img src={item.src} alt={item.label} loading="lazy" className="h-full w-full object-cover" />
            )}
            <span className="absolute bottom-4 left-4 rounded-full border border-border bg-background/70 px-4 py-2 text-xs uppercase tracking-widest backdrop-blur">
              {item.label}
              {item.kind === "video" ? " · Play" : ""}
            </span>
          </button>
        ))}
      </div>
    );
  }

  if (row.layout === "wide")
    return (
      <div className="mx-auto max-w-4xl">
        <MediaTile item={m[0]} className="aspect-video" onClick={() => onOpen(m, 0)} />
      </div>
    );

  if (row.layout === "duo")
    return (
      <div className="mx-auto grid max-w-4xl gap-4">
        <MediaTile item={m[0]} className="aspect-video" onClick={() => onOpen(m, 0)} />
        <MediaTile item={m[1]} className="aspect-video" onClick={() => onOpen(m, 1)} />
      </div>
    );

  if (row.layout === "pair")
    return (
      <div className="grid gap-4 sm:grid-cols-2 sm:items-start">
        <MediaTile item={m[0]} className="aspect-[3/5]" onClick={() => onOpen(m, 0)} />
        <MediaTile item={m[1]} className="aspect-[4/5] sm:mt-24" onClick={() => onOpen(m, 1)} />
      </div>
    );

  if (row.layout === "stack")
    return (
      <div className="grid gap-4 md:grid-cols-[3fr_2fr] md:items-start">
        <div className="grid gap-4">
          <MediaTile item={m[0]} className="aspect-video" onClick={() => onOpen(m, 0)} />
          <MediaTile item={m[1]} className="aspect-video" onClick={() => onOpen(m, 1)} />
        </div>
        <MediaTile item={m[2]} className="aspect-[3/5] md:mt-20" onClick={() => onOpen(m, 2)} />
      </div>
    );

  return (
    <div className="grid gap-4 md:grid-cols-[0.633fr_1fr]">
      <MediaTile item={m[0]} className="aspect-[9/16] md:row-span-2 md:aspect-auto" onClick={() => onOpen(m, 0)} />
      <MediaTile item={m[1]} className="aspect-video" onClick={() => onOpen(m, 1)} />
      <MediaTile item={m[2]} className="aspect-video" onClick={() => onOpen(m, 2)} />
    </div>
  );
}

function MediaTile({ item, className, onClick }: { item: MediaItem | undefined; className: string; onClick: () => void }) {
  if (!item)
    return (
      <div className={`flex items-center justify-center border border-dashed border-border text-xs uppercase tracking-widest text-muted-foreground ${className}`}>
        Your render here
      </div>
    );
  return (
    <button type="button" onClick={onClick} aria-label={`Open ${item.label}`} className={`group relative overflow-hidden bg-card ${className}`}>
      <img src={item.src} alt={item.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
    </button>
  );
}
