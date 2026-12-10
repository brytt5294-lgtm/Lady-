import { FormEvent, useEffect, useState } from 'react';
import { Check, Coffee } from 'lucide-react';

interface CoffeeSupport {
  id: string;
  cups: number;
  amount: number;
  supporterName: string;
  message: string;
  createdAt: string;
}

const COFFEE_TIERS = [1, 3, 5] as const;

export function BuyMeCoffeeSection() {
  const [cups, setCups] = useState<number>(3);
  const [supporterName, setSupporterName] = useState('');
  const [message, setMessage] = useState('');
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedEntry, setSubmittedEntry] = useState<CoffeeSupport | null>(null);
  const [totalCups, setTotalCups] = useState<number>(4);
  const [supporters, setSupporters] = useState<CoffeeSupport[]>([]);

  useEffect(() => {
    let active = true;
    fetch('/api/coffee')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (typeof data.totalCups === 'number') setTotalCups(data.totalCups);
        if (Array.isArray(data.supporters)) setSupporters(data.supporters);
      })
      .catch(() => {
        // graceful offline fallback
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleSupportSubmit(e?: FormEvent) {
    if (e) e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/coffee', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cups,
          supporterName: supporterName.trim() || 'Nail Bestie',
          message: message.trim(),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setSubmittedEntry(data.support);
        if (typeof data.totalCups === 'number') setTotalCups(data.totalCups);
        if (Array.isArray(data.supporters)) setSupporters(data.supporters);
        setSupporterName('');
        setMessage('');
        setShowNoteForm(false);
      }
    } catch {
      const localEntry: CoffeeSupport = {
        id: `local_${Date.now()}`,
        cups,
        amount: cups * 5,
        supporterName: supporterName.trim() || 'Nail Bestie',
        message: message.trim(),
        createdAt: new Date().toISOString(),
      };
      setSubmittedEntry(localEntry);
      setTotalCups((c) => c + cups);
      setSupporters((prev) => [localEntry, ...prev]);
      setSupporterName('');
      setMessage('');
      setShowNoteForm(false);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="coffee" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <p className="font-hand text-accent">support the wizard</p>
      <h2 className="font-hand text-3xl font-bold sm:text-4xl">
        ♡ Buy me a coffee
      </h2>

      <div className="mt-8 grid gap-6 rounded-2xl bg-cream p-6 text-primary-foreground md:grid-cols-2 md:p-10">
        <div className="flex flex-col justify-between gap-4">
          <div>
            <p className="font-display text-3xl italic">Fuel the next set ☕</p>
            <p className="mt-3 text-base leading-relaxed text-primary-foreground/90">
              Love the tutorials? A coffee helps cover polygel, tips and new nail
              art supplies for future videos.
            </p>
          </div>
          <p className="font-hand text-sm text-primary-foreground/80 tabular-nums">
            {totalCups} coffees gifted by the community
          </p>
        </div>

        <div>
          <div className="flex gap-2">
            {COFFEE_TIERS.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => {
                  setCups(tier);
                  setSubmittedEntry(null);
                }}
                className={`flex-1 min-h-[48px] rounded-xl border-2 border-gold py-3 font-hand text-lg transition-colors whitespace-nowrap ${
                  cups === tier
                    ? 'bg-gold text-cream'
                    : 'text-primary-foreground hover:bg-gold/15'
                }`}
              >
                ☕ ×{tier}
              </button>
            ))}
          </div>

          {!showNoteForm ? (
            <div className="mt-3 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => handleSupportSubmit()}
                disabled={submitting}
                className="w-full min-h-[48px] rounded-full bg-primary-foreground py-3 text-center font-hand text-lg text-cream hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                {submitting ? 'Sending support…' : `Support $${cups * 5}`}
              </button>
              <button
                type="button"
                onClick={() => setShowNoteForm(true)}
                className="self-center text-xs font-medium underline underline-offset-4 text-primary-foreground/80 hover:text-primary-foreground py-1"
              >
                Add your name &amp; note before supporting
              </button>
            </div>
          ) : (
            <form onSubmit={handleSupportSubmit} className="mt-4 space-y-2.5">
              <input
                type="text"
                value={supporterName}
                onChange={(e) => setSupporterName(e.target.value)}
                placeholder="Your name or handle (optional)"
                aria-label="Your name or handle"
                className="w-full rounded-xl border border-gold/40 bg-white/60 px-3.5 py-2.5 text-sm text-primary-foreground placeholder:text-primary-foreground/55"
              />
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Say hi or request a zodiac / nail set idea…"
                aria-label="Support message"
                className="w-full rounded-xl border border-gold/40 bg-white/60 px-3.5 py-2 text-sm text-primary-foreground placeholder:text-primary-foreground/55 resize-none"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 min-h-[44px] rounded-full bg-primary-foreground py-2.5 text-center font-hand text-base text-cream hover:opacity-90 transition-opacity disabled:opacity-60"
                >
                  {submitting ? 'Sending…' : `Send $${cups * 5} ☕`}
                </button>
                <button
                  type="button"
                  onClick={() => setShowNoteForm(false)}
                  className="rounded-full border border-gold px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-gold/10"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {submittedEntry && (
            <div
              role="status"
              className="mt-4 flex items-start gap-2.5 rounded-xl border border-gold/40 bg-white/55 px-4 py-3 text-sm text-primary-foreground"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <div>
                <p className="font-semibold">
                  Thank you, {submittedEntry.supporterName}! (${submittedEntry.amount})
                </p>
                <p className="text-xs text-primary-foreground/80">
                  Your {submittedEntry.cups === 1 ? 'coffee' : `${submittedEntry.cups} coffees`} &amp; note are now on the supporter wall. Daily reminder that you&apos;re doing amazing!
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {supporters.length > 0 && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {supporters.slice(0, 3).map((s) => (
            <div
              key={s.id}
              className="rounded-2xl bg-card p-4 border border-border"
            >
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="font-hand font-bold text-foreground truncate">
                  {s.supporterName}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-accent tabular-nums shrink-0">
                  <Coffee className="h-3.5 w-3.5" />
                  {s.cups} × $5
                </span>
              </div>
              {s.message && (
                <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
                  &ldquo;{s.message}&rdquo;
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
