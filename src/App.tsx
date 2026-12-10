import { useEffect, useMemo, useState } from 'react';
import { Printer, Search } from 'lucide-react';
import {
  AUDIENCE_DEMOGRAPHICS,
  CHANNEL_PROFILE,
  PARTNERSHIP_OPTIONS,
  VIDEOS,
  VideoItem,
  computeChannelMetrics,
  formatCompactNumber,
} from './data/channelData';
import { FourPointStar } from './components/SparkleIcon';
import { VideoCard } from './components/VideoCard';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { BuyMeCoffeeSection } from './components/BuyMeCoffeeSection';
import { ContactSection } from './components/ContactSection';

type VideoFilter = 'Latest' | 'Popular' | 'Tutorials' | 'Horoscope';

const VIDEO_FILTERS: VideoFilter[] = [
  'Latest',
  'Popular',
  'Tutorials',
  'Horoscope',
];

function Section({
  id,
  title,
  kicker,
  children,
}: {
  id: string;
  title: string;
  kicker?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      {kicker && <p className="font-hand text-accent">{kicker}</p>}
      <h2 className="font-hand text-3xl font-bold sm:text-4xl">♡ {title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function DemographicBar({
  label,
  percentage,
}: {
  label: string;
  percentage: number;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="text-muted-foreground tabular-nums">
          {percentage}%
        </span>
      </div>
      <div className="mt-1.5 h-2 rounded-full bg-muted overflow-hidden">
        <div
          className="h-2 rounded-full bg-accent transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function App() {
  const [liveStats, setLiveStats] = useState({
    subscribers: CHANNEL_PROFILE.subscribers,
    totalViews: CHANNEL_PROFILE.totalViews,
    videoCount: CHANNEL_PROFILE.videoCount,
  });
  const [activeFilter, setActiveFilter] = useState<VideoFilter>('Latest');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(12);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [selectedPackage, setSelectedPackage] = useState('');
  const [bannerSrc, setBannerSrc] = useState<string>(CHANNEL_PROFILE.banner);
  const [avatarSrc, setAvatarSrc] = useState<string>(CHANNEL_PROFILE.avatar);

  useEffect(() => {
    let active = true;
    fetch('/api/channel-live')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setLiveStats((prev) => ({
          subscribers: data.subscribers || prev.subscribers,
          totalViews: data.totalViews || prev.totalViews,
          videoCount: data.videoCount || prev.videoCount,
        }));
      })
      .catch(() => {
        // Keep verified baseline snapshot
      });
    return () => {
      active = false;
    };
  }, []);

  const metrics = useMemo(
    () => computeChannelMetrics(VIDEOS, liveStats.subscribers),
    [liveStats.subscribers]
  );

  const topPerforming = useMemo(
    () => [...VIDEOS].sort((a, b) => b.views - a.views).slice(0, 6),
    []
  );

  const filteredVideos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let list = query
      ? VIDEOS.filter((v) => v.title.toLowerCase().includes(query))
      : VIDEOS;

    if (activeFilter === 'Popular') {
      list = [...list].sort((a, b) => b.views - a.views);
    } else if (activeFilter === 'Tutorials') {
      list = list.filter((v) =>
        /tutorial|how to|beginner|step-by-step|removal|overlay/i.test(v.title)
      );
    } else if (activeFilter === 'Horoscope') {
      list = list.filter((v) =>
        /horoscope|zodiac|inspired|aries|taurus|gemini|cancer|leo|virgo|libra|scorpio|sagittarius|capricorn|aquarius|pisces/i.test(
          v.title
        )
      );
    }

    return list;
  }, [activeFilter, searchQuery]);

  const metricCards = [
    ['Subscribers', formatCompactNumber(liveStats.subscribers)],
    ['Lifetime views', formatCompactNumber(liveStats.totalViews)],
    ['Avg views / video', formatCompactNumber(metrics.avg)],
    ['Median views', formatCompactNumber(metrics.median)],
    ['Recent avg (last 12)', formatCompactNumber(metrics.recentAvg)],
    ['Views per sub', `${metrics.viewsPerSub}%`],
    ['100K+ view videos', String(metrics.hits100k)],
    ['Avg watch length', `${metrics.avgMinutes} min`],
  ] as const;

  function handleSelectPartnership(title: string) {
    setSelectedPackage(title);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen font-sans bg-background text-foreground">
      {/* Three-zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
          <a
            href="#top"
            className="font-hand text-xl font-bold text-foreground whitespace-nowrap shrink-0"
          >
            ♡ thenailwizrd
          </a>

          <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a
              href="#stats"
              className="hover:text-foreground transition-colors whitespace-nowrap shrink-0"
            >
              Stats
            </a>
            <a
              href="#audience"
              className="hover:text-foreground transition-colors whitespace-nowrap shrink-0"
            >
              Audience
            </a>
            <a
              href="#videos"
              className="hover:text-foreground transition-colors whitespace-nowrap shrink-0"
            >
              Videos
            </a>
            <a
              href="#coffee"
              className="hover:text-foreground transition-colors whitespace-nowrap shrink-0"
            >
              Buy me a coffee
            </a>
          </div>

          <a
            href="#contact"
            className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            Work with me
          </a>
        </nav>
      </header>

      <main>
        {/* Channel Hero */}
        <div id="top" className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-cream">
            <img
              src={bannerSrc}
              alt="Thenailwizrd banner: let's do nails and decode the stars together"
              referrerPolicy="no-referrer"
              onError={() => {
                if (bannerSrc !== CHANNEL_PROFILE.bannerFallback) {
                  setBannerSrc(CHANNEL_PROFILE.bannerFallback);
                }
              }}
              className="h-36 w-full object-cover sm:h-56"
            />
          </div>

          <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5">
            <img
              src={avatarSrc}
              alt="thenailwizrd channel avatar"
              referrerPolicy="no-referrer"
              onError={() => {
                if (avatarSrc !== CHANNEL_PROFILE.avatarFallback) {
                  setAvatarSrc(CHANNEL_PROFILE.avatarFallback);
                }
              }}
              className="h-24 w-24 shrink-0 rounded-full object-cover bg-card sm:h-36 sm:w-36"
            />

            <div className="min-w-0">
              <h1 className="font-hand text-3xl font-bold sm:text-5xl text-foreground">
                ♡ thenailwizrd
              </h1>
              <p className="font-hand text-muted-foreground tabular-nums">
                {CHANNEL_PROFILE.handle} ·{' '}
                {formatCompactNumber(liveStats.subscribers)} subscribers ·{' '}
                {liveStats.videoCount} videos
              </p>
              <p className="mt-1 hidden font-hand text-muted-foreground sm:block">
                ⭒ {CHANNEL_PROFILE.description} ⭒
              </p>
            </div>
          </div>

          <p className="mt-3 font-hand text-muted-foreground sm:hidden">
            ⭒ {CHANNEL_PROFILE.description} ⭒
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a
              href={`${CHANNEL_PROFILE.url}?sub_confirmation=1`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 min-h-[48px] flex items-center justify-center rounded-full bg-foreground py-3 text-center font-hand text-lg text-background hover:opacity-90 transition-opacity"
            >
              Subscribe
            </a>
            <a
              href="#contact"
              className="flex-1 min-h-[48px] flex items-center justify-center rounded-full border border-border py-3 text-center font-hand text-lg text-foreground hover:bg-secondary transition-colors"
            >
              Contact for collabs
            </a>
          </div>
        </div>

        {/* About the channel */}
        <Section
          id="about"
          title="About the channel"
          kicker="the wizard behind the nails"
        >
          <div className="grid gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                thenailwizrd makes long-form, step-by-step{' '}
                <span className="text-foreground">
                  polygel and gel-x nail tutorials
                </span>{' '}
                filmed at home — from beginner-friendly French tips to
                maximalist 3D flowers, chrome, cat-eye and stiletto sets.
              </p>
              <p>
                The signature twist: a running{' '}
                <span className="text-foreground">
                  zodiac series (now in Season 3)
                </span>{' '}
                where each set is inspired by a horoscope sign — &ldquo;let&apos;s
                do nails and decode the stars together.&rdquo;
              </p>
              <p>
                Every video ends with the same promise: a daily reminder that
                you&apos;re doing amazing ✨
              </p>
            </div>

            <div className="rounded-2xl bg-cream p-6 text-primary-foreground">
              <FourPointStar className="h-6 w-6 text-gold" />
              <p className="mt-2 font-display text-3xl italic">Thenailwizrd</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li>📅 Joined {CHANNEL_PROFILE.joined}</li>
                <li className="tabular-nums">
                  🎬 {liveStats.videoCount} uploads · ~{metrics.avgMinutes} min
                  average tutorial
                </li>
                <li>💅 Polygel · Gel-X · Builder gel · 3D nail art</li>
                <li>🌙 {CHANNEL_PROFILE.email}</li>
              </ul>
            </div>
          </div>
        </Section>

        {/* Engagement metrics */}
        <Section
          id="stats"
          title="Engagement metrics"
          kicker="public channel data"
        >
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {metricCards.map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-card p-5">
                <p className="font-display text-3xl text-foreground tabular-nums">
                  {value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Calculated from {VIDEOS.length} public long-form videos. Long
              tutorials (~{metrics.avgMinutes} min) mean brand mentions get real
              screen time, and evergreen &ldquo;how to&rdquo; videos keep
              earning views for years.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-2 self-start rounded-full border border-border px-4 py-2 text-xs font-medium text-foreground hover:bg-secondary transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5 text-accent" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </Section>

        {/* Audience demographics */}
        <Section id="audience" title="Audience demographics" kicker="estimated">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['Gender', AUDIENCE_DEMOGRAPHICS.gender],
              ['Age', AUDIENCE_DEMOGRAPHICS.age],
              ['Top locations', AUDIENCE_DEMOGRAPHICS.locations],
            ].map(([heading, rows]) => (
              <div
                key={heading as string}
                className="space-y-3 rounded-2xl bg-card p-6"
              >
                <h3 className="font-hand text-xl font-bold text-foreground">
                  {heading as string}
                </h3>
                {(rows as typeof AUDIENCE_DEMOGRAPHICS.gender).map((row) => (
                  <DemographicBar
                    key={row.label}
                    label={row.label}
                    percentage={row.percentage}
                  />
                ))}
              </div>
            ))}
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            Estimates based on the channel&apos;s niche (DIY at-home nail art,
            English-language; 69% core beauty buyers aged 18–34). Exact figures
            from YouTube Studio are available on request.
          </p>
        </Section>

        {/* Top performing videos */}
        <Section id="popular" title="Top performing videos">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topPerforming.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onSelect={setActiveVideo}
              />
            ))}
          </div>
        </Section>

        {/* All videos */}
        <Section id="videos" title="All videos">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
              {VIDEO_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter);
                    setVisibleCount(12);
                  }}
                  className={`shrink-0 min-h-[40px] rounded-lg px-3.5 py-1.5 font-hand text-sm transition-colors whitespace-nowrap ${
                    activeFilter === filter
                      ? 'bg-foreground text-background'
                      : 'bg-muted text-foreground hover:bg-secondary'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(12);
                }}
                placeholder="Search videos…"
                aria-label="Search videos"
                className="w-full sm:w-64 rounded-full border border-input bg-transparent pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <p className="mt-3 text-sm text-muted-foreground tabular-nums">
            {filteredVideos.length}{' '}
            {filteredVideos.length === 1 ? 'video' : 'videos'}
          </p>

          {filteredVideos.length === 0 ? (
            <div className="mt-6 rounded-2xl bg-card p-8 text-center">
              <p className="font-hand text-lg text-foreground">
                No tutorials matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('Latest');
                }}
                className="mt-3 rounded-full border border-border px-4 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredVideos.slice(0, visibleCount).map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onSelect={setActiveVideo}
                />
              ))}
            </div>
          )}

          {visibleCount < filteredVideos.length && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 12)}
                className="min-h-[44px] rounded-full border border-border px-6 py-2 font-hand text-base text-foreground hover:bg-secondary transition-colors"
              >
                Show more
              </button>
              {filteredVideos.length - visibleCount > 12 && (
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredVideos.length)}
                  className="min-h-[44px] rounded-full px-4 py-2 font-hand text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Show all ({filteredVideos.length})
                </button>
              )}
            </div>
          )}
        </Section>

        {/* Partnership options */}
        <Section id="partner" title="Partnership options">
          <div className="grid gap-4 md:grid-cols-3">
            {PARTNERSHIP_OPTIONS.map((option) => (
              <div
                key={option.id}
                className="flex flex-col justify-between rounded-2xl border border-border p-6"
              >
                <div>
                  <FourPointStar className="h-5 w-5 text-accent" />
                  <h3 className="mt-3 font-hand text-xl font-bold text-foreground">
                    {option.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {option.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-border flex items-center justify-between gap-2">
                  <span className="text-xs text-muted-foreground">
                    {option.deliverables.split(' · ')[0]}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectPartnership(option.title)}
                    className="text-xs font-medium text-accent hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    Inquire →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Buy me a coffee */}
        <BuyMeCoffeeSection />

        {/* Business inquiries */}
        <ContactSection selectedPackage={selectedPackage} />
      </main>

      <footer className="border-t border-border py-8 text-center font-hand text-muted-foreground">
        ⭒ Daily reminder that you&apos;re doing amazing ⭒
      </footer>

      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
}
