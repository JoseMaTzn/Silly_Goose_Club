import { useState } from 'react';
import { Calendar, Check, ExternalLink, Hand, MapPin, MessageCircle, Navigation, Users } from 'lucide-react';
import type { ClubEvent } from '../types';

interface EventsSectionProps {
  events: ClubEvent[];
  visitorName: string;
  onToggleGoing: (eventId: string) => void;
  onAddBuddyNote: (eventId: string, author: string, program: string, note: string) => void;
  onWaveBuddyNote: (eventId: string, noteId: string) => void;
}

export function EventsSection({
  events,
  visitorName,
  onToggleGoing,
  onAddBuddyNote,
  onWaveBuddyNote,
}: EventsSectionProps) {
  const [openComposerId, setOpenComposerId] = useState<string | null>(null);
  const [noteProgram, setNoteProgram] = useState('');
  const [noteText, setNoteText] = useState('');

  const handleSubmitNote = (e: React.FormEvent, eventId: string) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    onAddBuddyNote(
      eventId,
      visitorName.trim() || 'Seneca Student',
      noteProgram.trim() || 'Newnham',
      noteText.trim()
    );
    setNoteText('');
    setNoteProgram('');
    setOpenComposerId(null);
  };

  return (
    <section id="events" className="scroll-mt-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-block rounded-full border-2 border-emerald-950 bg-amber-300 px-3 py-0.5 text-xs font-extrabold uppercase tracking-wide text-emerald-950">
            Next Events & Registration
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold text-emerald-950 sm:text-4xl">
            See what’s coming up & register
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-emerald-900/80">
            Register officially via SSF or tap <strong>Count Me In</strong> to let others know
            you’re going. Drop a note below if you want someone to walk over with.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {events.map((ev) => {
          const cleanName = visitorName.trim() || 'Seneca Student';
          const isGoing = ev.attendees.some(
            (a) => a.toLowerCase() === cleanName.toLowerCase()
          );

          return (
            <article
              key={ev.id}
              className="flex flex-col justify-between rounded-3xl border-2 border-emerald-950 bg-white p-5 shadow-[5px_5px_0px_#062c20]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-emerald-950 bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-950">
                    {ev.vibeTag}
                  </span>
                  <span className="text-xs font-bold text-emerald-800">{ev.dateLabel}</span>
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold leading-tight text-emerald-950">
                  {ev.title}
                </h3>

                <div className="mt-3 space-y-1.5 text-xs font-semibold text-emerald-900/85">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    <span>{ev.timeLabel}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-rose-600" />
                    <span>{ev.meetSpot}</span>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-emerald-950/85">{ev.description}</p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900">
                  <span>{ev.perks}</span>
                  {ev.mapLink && (
                    <a
                      href={ev.mapLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-800 underline hover:text-emerald-950"
                    >
                      <Navigation className="h-3 w-3" />
                      Route Map
                    </a>
                  )}
                </div>

                {/* Buddy Notes Thread */}
                <div className="mt-4 border-t-2 border-dashed border-emerald-950/15 pt-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-emerald-900">
                      <MessageCircle className="h-3.5 w-3.5" />
                      Go Together ({ev.buddyNotes.length})
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenComposerId((curr) => (curr === ev.id ? null : ev.id))
                      }
                      className="text-xs font-bold text-emerald-700 underline hover:text-emerald-950"
                    >
                      {openComposerId === ev.id ? 'Cancel' : '+ Drop a note'}
                    </button>
                  </div>

                  {openComposerId === ev.id && (
                    <form
                      onSubmit={(e) => handleSubmitNote(e, ev.id)}
                      className="mb-3 space-y-2 rounded-2xl border border-emerald-950/20 bg-emerald-50/70 p-3"
                    >
                      <input
                        type="text"
                        value={noteProgram}
                        onChange={(e) => setNoteProgram(e.target.value)}
                        placeholder="Program / Sem (e.g. CPA Sem 2)"
                        className="w-full rounded-lg border border-emerald-950/25 bg-white px-2.5 py-1.5 text-xs text-emerald-950 focus:border-emerald-700 focus:outline-none"
                      />
                      <textarea
                        rows={2}
                        required
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="e.g. Waiting near Tims 10 mins before if anyone wants to walk over!"
                        className="w-full rounded-lg border border-emerald-950/25 bg-white px-2.5 py-1.5 text-xs text-emerald-950 focus:border-emerald-700 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="w-full rounded-lg bg-emerald-800 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                      >
                        Post Buddy Note
                      </button>
                    </form>
                  )}

                  <div className="space-y-2">
                    {ev.buddyNotes.map((bn) => (
                      <div
                        key={bn.id}
                        className="rounded-xl border border-emerald-950/15 bg-[#FAF7EE] p-2.5 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-emerald-950">
                            {bn.author}{' '}
                            <span className="font-medium text-emerald-800/75">• {bn.program}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => onWaveBuddyNote(ev.id, bn.id)}
                            className="inline-flex items-center gap-1 rounded-full border border-emerald-950/20 bg-white px-2 py-0.5 text-[11px] font-bold text-emerald-900 hover:bg-amber-100"
                            title="Say I'll meet you there!"
                          >
                            <Hand className="h-3 w-3 text-amber-600" />
                            {bn.waves}
                          </button>
                        </div>
                        <p className="mt-1 leading-snug text-emerald-950/85">{bn.note}</p>
                      </div>
                    ))}
                    {ev.buddyNotes.length === 0 && (
                      <p className="text-xs italic text-emerald-900/60">
                        No buddy notes yet—be the first to say when you’re heading over!
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-4 border-t-2 border-emerald-950/10 pt-3">
                <div className="mb-2.5 flex items-center justify-between text-xs text-emerald-900/80">
                  <span className="inline-flex items-center gap-1 font-bold">
                    <Users className="h-3.5 w-3.5 text-emerald-700" />
                    {ev.attendees.length} going
                  </span>
                  <span className="max-w-[180px] truncate">{ev.attendees.join(', ')}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleGoing(ev.id)}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-emerald-950 px-3 py-2 text-xs font-extrabold transition ${
                      isGoing
                        ? 'bg-emerald-200 text-emerald-950'
                        : 'bg-emerald-700 text-white hover:bg-emerald-800'
                    }`}
                  >
                    {isGoing && <Check className="h-3.5 w-3.5" />}
                    {isGoing ? "I'm Going!" : 'Count Me In'}
                  </button>

                  {ev.rsvpLink && (
                    <a
                      href={ev.rsvpLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border-2 border-emerald-950 bg-amber-300 px-3 py-2 text-xs font-extrabold text-emerald-950 hover:bg-amber-200"
                    >
                      Register (SSF)
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
