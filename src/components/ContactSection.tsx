import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { CHANNEL_PROFILE, PARTNERSHIP_OPTIONS } from '../data/channelData';

interface ContactSectionProps {
  selectedPackage: string;
}

export function ContactSection({ selectedPackage }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [showBriefForm, setShowBriefForm] = useState(false);
  const [brandName, setBrandName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [partnershipType, setPartnershipType] = useState<string>(
    selectedPackage || PARTNERSHIP_OPTIONS[0].title
  );
  const [budgetRange, setBudgetRange] = useState('$500 – $1,500');
  const [campaignNotes, setCampaignNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (selectedPackage) {
      setPartnershipType(selectedPackage);
      setShowBriefForm(true);
      setSubmittedId(null);
    }
  }, [selectedPackage]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CHANNEL_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors in restricted frames
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!brandName.trim()) {
      setError('Please enter your brand or agency name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setError('Please enter a valid contact email.');
      return;
    }
    if (campaignNotes.trim().length < 10) {
      setError('Please add a short campaign summary (10+ characters).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brandName: brandName.trim(),
          contactEmail: contactEmail.trim(),
          partnershipType,
          budgetRange,
          campaignNotes: campaignNotes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Could not send inquiry. Please try again.');
        return;
      }
      setSubmittedId(data.inquiry?.id || 'SENT');
      setBrandName('');
      setContactEmail('');
      setCampaignNotes('');
    } catch {
      setError('Network error — please use the direct email button below.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h2 className="font-hand text-3xl font-bold sm:text-4xl">
        ♡ Business inquiries
      </h2>

      <div className="mt-8 rounded-2xl bg-card p-6 sm:p-10 text-center">
        <p className="font-hand text-2xl sm:text-3xl text-foreground break-all">
          🌙 {CHANNEL_PROFILE.email}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${CHANNEL_PROFILE.email}?subject=${encodeURIComponent(
              `Brand partnership inquiry — ${partnershipType}`
            )}`}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Email for collaborations
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground hover:bg-secondary transition-colors whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-accent" />
                <span>Email copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy email</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setShowBriefForm((v) => !v);
              setSubmittedId(null);
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-accent hover:bg-secondary transition-colors whitespace-nowrap"
          >
            <Send className="h-4 w-4" />
            <span>{showBriefForm ? 'Hide campaign form' : 'Send brief online'}</span>
          </button>
        </div>

        {showBriefForm && (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 max-w-2xl rounded-2xl border border-border bg-background/60 p-5 sm:p-6 text-left"
          >
            <h3 className="font-hand text-xl font-bold text-foreground">
              Send a campaign brief
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Share product details and preferred format — responses usually arrive within 48 hours.
            </p>

            {submittedId ? (
              <div
                role="status"
                className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm text-foreground"
              >
                <p className="font-semibold">
                  Inquiry received ({submittedId})
                </p>
                <p className="mt-1 text-muted-foreground">
                  Thank you! Your {partnershipType} brief has been logged for{' '}
                  {CHANNEL_PROFILE.email}.
                </p>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="brandName"
                    className="block text-xs font-medium text-muted-foreground mb-1.5"
                  >
                    Brand or agency
                  </label>
                  <input
                    id="brandName"
                    type="text"
                    required
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="e.g. Makartt, Beetles, Saviland"
                    className="w-full rounded-xl border border-input bg-transparent px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contactEmail"
                    className="block text-xs font-medium text-muted-foreground mb-1.5"
                  >
                    Work email
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="partnerships@brand.com"
                    className="w-full rounded-xl border border-input bg-transparent px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="partnershipType"
                    className="block text-xs font-medium text-muted-foreground mb-1.5"
                  >
                    Partnership format
                  </label>
                  <select
                    id="partnershipType"
                    value={partnershipType}
                    onChange={(e) => setPartnershipType(e.target.value)}
                    className="w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-sm text-foreground"
                  >
                    {PARTNERSHIP_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.title}>
                        {opt.title}
                      </option>
                    ))}
                    <option value="Multi-video series">Multi-video series</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="budgetRange"
                    className="block text-xs font-medium text-muted-foreground mb-1.5"
                  >
                    Estimated budget
                  </label>
                  <select
                    id="budgetRange"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-sm text-foreground"
                  >
                    <option value="PR Gifting + Affiliate">PR Gifting + Affiliate</option>
                    <option value="$500 – $1,500">$500 – $1,500</option>
                    <option value="$1,500 – $3,000">$1,500 – $3,000</option>
                    <option value="$3,000+">$3,000+</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="campaignNotes"
                    className="block text-xs font-medium text-muted-foreground mb-1.5"
                  >
                    Product &amp; timeline notes
                  </label>
                  <textarea
                    id="campaignNotes"
                    rows={3}
                    required
                    value={campaignNotes}
                    onChange={(e) => setCampaignNotes(e.target.value)}
                    placeholder="Tell us about the collection, launch window, and deliverables…"
                    className="w-full rounded-xl border border-input bg-transparent px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 resize-none"
                  />
                </div>

                {error && (
                  <p className="sm:col-span-2 text-xs text-red-400" role="alert">
                    {error}
                  </p>
                )}

                <div className="sm:col-span-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="min-h-[44px] rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-60"
                  >
                    {submitting ? 'Sending brief…' : 'Submit inquiry'}
                  </button>
                </div>
              </div>
            )}
          </form>
        )}

        <div className="mt-6 flex justify-center gap-6 text-sm">
          <a
            href={CHANNEL_PROFILE.url}
            target="_blank"
            rel="noreferrer"
            className="text-accent hover:underline underline-offset-4"
          >
            YouTube
          </a>
          <a
            href={CHANNEL_PROFILE.tiktok}
            target="_blank"
            rel="noreferrer"
            className="text-accent hover:underline underline-offset-4"
          >
            TikTok
          </a>
          <a
            href={CHANNEL_PROFILE.instagram}
            target="_blank"
            rel="noreferrer"
            className="text-accent hover:underline underline-offset-4"
          >
            Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
