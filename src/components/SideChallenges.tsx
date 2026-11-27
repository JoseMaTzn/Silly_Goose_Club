import { useState } from 'react';
import { Award, Camera, Flame, ImagePlus, Send, Sparkles, Trophy, X } from 'lucide-react';
import type { SideChallenge } from '../types';
import { resizeImageFile } from '../utils/imageResize';

interface SideChallengesProps {
  challenges: SideChallenge[];
  visitorName: string;
  onAddEntry: (
    challengeId: string,
    author: string,
    program: string,
    submission: string,
    imageDataUrl?: string
  ) => Promise<void>;
  onVoteEntry: (challengeId: string, entryId: string) => Promise<void>;
}

export function SideChallenges({
  challenges,
  visitorName,
  onAddEntry,
  onVoteEntry,
}: SideChallengesProps) {
  const [openFormId, setOpenFormId] = useState<string | null>(null);
  const [program, setProgram] = useState('');
  const [submission, setSubmission] = useState('');
  const [imageDataUrl, setImageDataUrl] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  const resetForm = () => {
    setProgram('');
    setSubmission('');
    setImageDataUrl(undefined);
    setFormError(null);
    setOpenFormId(null);
  };

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormError(null);
    try {
      const resized = await resizeImageFile(file);
      setImageDataUrl(resized);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not load image.');
    }
  };

  const handleSubmit = async (e: React.FormEvent, challengeId: string) => {
    e.preventDefault();
    if (!submission.trim() && !imageDataUrl) {
      setFormError('Write a quick line or attach a photo.');
      return;
    }

    setSubmitting(true);
    setFormError(null);
    try {
      await onAddEntry(
        challengeId,
        visitorName.trim() || 'Seneca Student',
        program.trim() || 'Seneca',
        submission.trim(),
        imageDataUrl
      );
      resetForm();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not submit entry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="challenges" className="scroll-mt-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-block rounded-full border-2 border-emerald-950 bg-emerald-200 px-3 py-0.5 text-xs font-extrabold uppercase tracking-wide text-emerald-950">
            Photo & Campus Side Challenges
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold text-emerald-950 sm:text-4xl">
            Compete for prizes anytime (no event signup needed)
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-emerald-900/80">
            Can’t make an in-person Senecentre date because of classes or co-op? Snap a campus
            photo or drop a quick entry below—everyone on the live board can see it and vote.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {challenges.map((ch) => {
          const sortedEntries = [...ch.entries].sort((a, b) => b.votes - a.votes);
          const isOpen = openFormId === ch.id;

          return (
            <article
              key={ch.id}
              className="flex flex-col justify-between rounded-3xl border-2 border-emerald-950 bg-white p-5 shadow-[5px_5px_0px_#062c20]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-950 bg-amber-300 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-950">
                    <Trophy className="h-3 w-3" />
                    {ch.prize}
                  </span>
                  <span className="text-[11px] font-bold text-emerald-800">{ch.deadline}</span>
                </div>

                <h3 className="font-display mt-3 text-xl font-bold leading-snug text-emerald-950">
                  {ch.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-emerald-950/85">{ch.prompt}</p>

                <p className="mt-2.5 flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                  {ch.howToSubmit}
                </p>

                {/* Entries Leaderboard */}
                <div className="mt-4 space-y-2 border-t-2 border-dashed border-emerald-950/15 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wide text-emerald-900">
                      Live Entries ({ch.entries.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => (isOpen ? resetForm() : setOpenFormId(ch.id))}
                      className="text-xs font-extrabold text-emerald-700 underline hover:text-emerald-950"
                    >
                      {isOpen ? 'Cancel' : '+ Submit Entry'}
                    </button>
                  </div>

                  {isOpen && (
                    <form
                      onSubmit={(e) => handleSubmit(e, ch.id)}
                      className="space-y-2.5 rounded-2xl border border-emerald-950/20 bg-emerald-50/70 p-3"
                    >
                      <input
                        type="text"
                        value={program}
                        onChange={(e) => setProgram(e.target.value)}
                        placeholder="Program / Sem (optional)"
                        className="w-full rounded-lg border border-emerald-950/25 bg-white px-2.5 py-1.5 text-xs text-emerald-950 focus:border-emerald-700 focus:outline-none"
                      />
                      <textarea
                        rows={2}
                        value={submission}
                        onChange={(e) => setSubmission(e.target.value)}
                        placeholder="Write your joke, pitch, or photo caption..."
                        className="w-full rounded-lg border border-emerald-950/25 bg-white px-2.5 py-1.5 text-xs text-emerald-950 focus:border-emerald-700 focus:outline-none"
                      />

                      {/* Photo Upload */}
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-950/25 bg-white px-2.5 py-1.5 text-xs font-bold text-emerald-900 hover:bg-amber-50">
                          <ImagePlus className="h-3.5 w-3.5 text-emerald-700" />
                          {imageDataUrl ? 'Change Photo' : 'Attach Photo'}
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoChange}
                            className="hidden"
                          />
                        </label>
                        {imageDataUrl && (
                          <button
                            type="button"
                            onClick={() => setImageDataUrl(undefined)}
                            className="text-xs font-bold text-rose-700 underline"
                          >
                            Remove photo
                          </button>
                        )}
                      </div>

                      {imageDataUrl && (
                        <img
                          src={imageDataUrl}
                          alt="Preview before upload"
                          className="max-h-40 w-full rounded-xl border border-emerald-950/20 object-cover"
                        />
                      )}

                      {formError && (
                        <p className="text-xs font-bold text-rose-700">{formError}</p>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-800 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                      >
                        <Send className="h-3 w-3" />
                        {submitting ? 'Uploading...' : 'Post Entry'}
                      </button>
                    </form>
                  )}

                  <div className="space-y-2.5">
                    {sortedEntries.map((entry, idx) => (
                      <div
                        key={entry.id}
                        className={`rounded-xl border p-2.5 text-xs ${
                          idx === 0
                            ? 'border-amber-500/60 bg-amber-50'
                            : 'border-emerald-950/15 bg-[#FAF7EE]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-emerald-950">
                            {idx === 0 && (
                              <Award className="mr-1 inline h-3.5 w-3.5 text-amber-600" />
                            )}
                            {entry.author}{' '}
                            <span className="font-medium text-emerald-800/75">
                              • {entry.program}
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => void onVoteEntry(ch.id, entry.id)}
                            className="inline-flex items-center gap-1 rounded-full border border-emerald-950/25 bg-white px-2 py-0.5 text-[11px] font-extrabold text-emerald-950 hover:bg-amber-200"
                            title="Vote for this entry"
                          >
                            <Flame className="h-3 w-3 text-orange-500" />
                            {entry.votes}
                          </button>
                        </div>

                        {entry.imageUrl && (
                          <button
                            type="button"
                            onClick={() => setLightboxUrl(entry.imageUrl!)}
                            className="mt-2 block w-full overflow-hidden rounded-lg border border-emerald-950/20"
                          >
                            <img
                              src={entry.imageUrl}
                              alt={`Submission by ${entry.author}`}
                              className="max-h-44 w-full object-cover transition hover:scale-[1.02]"
                            />
                          </button>
                        )}

                        <p className="mt-1.5 leading-snug text-emerald-950/90">
                          {entry.submission}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => (isOpen ? resetForm() : setOpenFormId(ch.id))}
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-emerald-950 bg-emerald-700 py-2 text-xs font-extrabold text-white transition hover:bg-emerald-800"
              >
                <Camera className="h-3.5 w-3.5" />
                {isOpen ? 'Close Form' : 'Enter With Photo or Text'}
              </button>
            </article>
          );
        })}
      </div>

      {/* Photo Lightbox Modal */}
      {lightboxUrl && (
        <div
          onClick={() => setLightboxUrl(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-2xl border-2 border-white bg-black"
          >
            <button
              type="button"
              onClick={() => setLightboxUrl(null)}
              className="absolute right-3 top-3 rounded-full bg-black/70 p-1.5 text-white hover:bg-black"
              aria-label="Close photo"
            >
              <X className="h-5 w-5" />
            </button>
            <img src={lightboxUrl} alt="Campus side challenge entry" className="max-h-[85vh] w-auto" />
          </div>
        </div>
      )}
    </section>
  );
}
