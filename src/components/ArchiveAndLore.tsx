import { Camera, ExternalLink, Trophy } from 'lucide-react';
import { ARCHIVE_MOMENTS, CLUB_LINKS } from '../data/clubData';

export function ArchiveAndLore() {
  return (
    <section id="archive" className="scroll-mt-20 space-y-8">
      <div>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-block rounded-full border-2 border-emerald-950 bg-emerald-200 px-3 py-0.5 text-xs font-extrabold uppercase tracking-wide text-emerald-950">
              Past Events & Membership
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-emerald-950 sm:text-4xl">
              What past meetups look like
            </h2>
          </div>

          <a
            href={CLUB_LINKS.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-emerald-950 bg-white px-4 py-2 text-xs font-extrabold text-emerald-950 shadow-[3px_3px_0px_#062c20] hover:bg-amber-50"
          >
            <Camera className="h-3.5 w-3.5 text-rose-600" />
            Photos on {CLUB_LINKS.instagramHandle}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {ARCHIVE_MOMENTS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border-2 border-emerald-950 bg-white p-4 shadow-[4px_4px_0px_#062c20]"
            >
              <div>
                <div
                  className={`flex h-28 flex-col justify-between rounded-2xl border-2 border-emerald-950 p-3.5 ${item.accentColor}`}
                >
                  <div className="flex items-center justify-between text-[11px] font-extrabold uppercase">
                    <span>{item.dateLabel}</span>
                    <span>{item.location}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold leading-snug">
                    {item.eventTitle}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-emerald-950/85">{item.highlight}</p>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#FAF7EE] p-2.5 text-xs font-bold text-emerald-900">
                <Trophy className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                <span>{item.winnerNote}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* SSF Membership Strip */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border-2 border-emerald-950 bg-amber-200 p-6 text-emerald-950 shadow-[5px_5px_0px_#062c20] md:flex-row md:items-center">
        <div>
          <span className="inline-block rounded-full border border-emerald-950 bg-white px-3 py-0.5 text-[11px] font-extrabold uppercase">
            SSF Clubs Portal
          </span>
          <h3 className="font-display mt-2 text-2xl font-bold">
            Free lifetime membership for Seneca students
          </h3>
          <p className="mt-1 text-sm text-emerald-950/85">
            Register once via the Seneca Student Federation portal ({CLUB_LINKS.campus}).
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <a
            href={CLUB_LINKS.ssfPortalUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-emerald-950 bg-emerald-800 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-900"
          >
            Join on SSF Portal
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={`mailto:${CLUB_LINKS.ssfEmail}`}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-emerald-950 bg-white px-4 py-2.5 text-xs font-extrabold text-emerald-950 hover:bg-emerald-50"
          >
            {CLUB_LINKS.ssfEmail}
          </a>
        </div>
      </div>
    </section>
  );
}
