import { useCallback, useEffect, useState } from 'react';
import { Calendar, ExternalLink, HelpCircle, RefreshCw, Trophy, User, Wifi, WifiOff } from 'lucide-react';
import { ArchiveAndLore } from './components/ArchiveAndLore';
import { EventsSection } from './components/EventsSection';
import { GooseBadge } from './components/GooseBadge';
import { QuestionsSection } from './components/QuestionsSection';
import { SideChallenges } from './components/SideChallenges';
import {
  CLUB_LINKS,
  INITIAL_CHALLENGES,
  INITIAL_EVENTS,
  INITIAL_QUESTIONS,
} from './data/clubData';
import type { ClubEvent, ClubQuestion, SideChallenge } from './types';

const STORAGE_NAME_KEY = 'silly_goose_visitor_name_v2';

interface BoardState {
  events: ClubEvent[];
  challenges: SideChallenge[];
  questions: ClubQuestion[];
}

export default function App() {
  const [visitorName, setVisitorName] = useState<string>(() => {
    return localStorage.getItem(STORAGE_NAME_KEY) || 'Seneca Student';
  });

  const [events, setEvents] = useState<ClubEvent[]>(INITIAL_EVENTS);
  const [challenges, setChallenges] = useState<SideChallenge[]>(INITIAL_CHALLENGES);
  const [questions, setQuestions] = useState<ClubQuestion[]>(INITIAL_QUESTIONS);
  const [boardOnline, setBoardOnline] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_NAME_KEY, visitorName);
  }, [visitorName]);

  const applyBoard = (data: BoardState) => {
    setEvents(data.events);
    setChallenges(data.challenges);
    setQuestions(data.questions);
  };

  const fetchBoard = useCallback(async () => {
    try {
      const res = await fetch('/api/board');
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = (await res.json()) as BoardState;
      applyBoard(data);
      setBoardOnline(true);
      setSyncError(null);
    } catch {
      setBoardOnline(false);
    }
  }, []);

  useEffect(() => {
    void fetchBoard();
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void fetchBoard();
      }
    }, 5000);
    return () => window.clearInterval(intervalId);
  }, [fetchBoard]);

  async function postBoardUpdate(url: string, body?: Record<string, unknown>) {
    setSyncError(null);
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json();
    if (!res.ok) {
      const message = (data as { error?: string }).error || 'Request failed';
      setSyncError(message);
      throw new Error(message);
    }
    applyBoard(data as BoardState);
    setBoardOnline(true);
  }

  const handleToggleGoing = (eventId: string) => {
    const cleanName = visitorName.trim() || 'Seneca Student';
    void postBoardUpdate(`/api/events/${eventId}/rsvp`, { name: cleanName }).catch(() => {
      setSyncError('Live server offline—start it with "npm run dev" to save changes.');
    });
  };

  const handleAddBuddyNote = (
    eventId: string,
    author: string,
    program: string,
    note: string
  ) => {
    void postBoardUpdate(`/api/events/${eventId}/notes`, { author, program, note }).catch(() => {
      setSyncError('Live server offline—start it with "npm run dev" to post buddy notes.');
    });
  };

  const handleWaveBuddyNote = (eventId: string, noteId: string) => {
    void postBoardUpdate(`/api/events/${eventId}/notes/${noteId}/wave`).catch(() => {});
  };

  const handleAddChallengeEntry = async (
    challengeId: string,
    author: string,
    program: string,
    submission: string,
    imageDataUrl?: string
  ) => {
    await postBoardUpdate(`/api/challenges/${challengeId}/entries`, {
      author,
      program,
      submission,
      imageDataUrl,
    });
  };

  const handleVoteChallengeEntry = async (challengeId: string, entryId: string) => {
    await postBoardUpdate(`/api/challenges/${challengeId}/entries/${entryId}/vote`).catch(
      () => {}
    );
  };

  const handleAskQuestion = (author: string, question: string) => {
    void postBoardUpdate('/api/questions', { author, question }).catch(() => {
      setSyncError('Live server offline—start it with "npm run dev" to post questions.');
    });
  };

  const handleAnswerQuestion = (questionId: string, answer: string) => {
    void postBoardUpdate(`/api/questions/${questionId}/answer`, { answer }).catch(() => {});
  };

  return (
    <div className="min-h-screen bg-[#FAF7EE] text-emerald-950">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b-2 border-emerald-950 bg-[#FAF7EE]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <GooseBadge className="h-10 w-10" />
            <div>
              <span className="font-display block text-lg font-bold leading-none text-emerald-950">
                {CLUB_LINKS.clubName}
              </span>
              <span className="text-[11px] font-bold text-emerald-800">
                Seneca Polytechnic • Newnham
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-5 text-xs font-extrabold text-emerald-950 md:flex">
            <a href="#events" className="hover:text-emerald-700">
              Next Events
            </a>
            <a href="#challenges" className="hover:text-emerald-700">
              Side Challenges
            </a>
            <a href="#questions" className="hover:text-emerald-700">
              Questions & Discord
            </a>
            <a href="#archive" className="hover:text-emerald-700">
              Past Events
            </a>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void fetchBoard()}
              title={
                boardOnline
                  ? 'Connected to live club board (click to refresh)'
                  : 'Server not detected — run npm run dev'
              }
              className={`inline-flex items-center gap-1.5 rounded-xl border-2 border-emerald-950 px-2.5 py-1.5 text-[11px] font-extrabold ${
                boardOnline
                  ? 'bg-emerald-200 text-emerald-950'
                  : 'bg-amber-100 text-amber-950'
              }`}
            >
              {boardOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{boardOnline ? 'Live Board' : 'Offline'}</span>
              <RefreshCw className="h-3 w-3 opacity-70" />
            </button>

            <label
              className="flex items-center gap-1.5 rounded-xl border-2 border-emerald-950 bg-white px-2.5 py-1.5 text-xs"
              title="Your name for RSVPs, challenge entries, and questions"
            >
              <User className="h-3.5 w-3.5 text-emerald-700" />
              <input
                type="text"
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                aria-label="Your name"
                className="w-28 bg-transparent font-bold text-emerald-950 focus:outline-none sm:w-32"
              />
            </label>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl space-y-16 px-4 py-8 sm:px-6 sm:py-12">
        {syncError && (
          <div className="rounded-2xl border-2 border-emerald-950 bg-rose-100 px-4 py-3 text-xs font-bold text-rose-950">
            {syncError}
          </div>
        )}

        {/* Hero Section */}
        <section className="grid items-center gap-8 rounded-[2rem] border-2 border-emerald-950 bg-white p-6 shadow-[8px_8px_0px_#062c20] sm:p-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <span className="inline-block rounded-full border-2 border-emerald-950 bg-emerald-200 px-3 py-1 text-xs font-extrabold text-emerald-950">
              Seneca Student Federation Club • Live Campus Board
            </span>

            <h1 className="font-display mt-4 text-4xl font-bold leading-[1.08] text-emerald-950 sm:text-5xl">
              Lighthearted events, side competitions & new friends at Seneca.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-emerald-900/85">
              Check what’s happening next at <strong>{CLUB_LINKS.clubName}</strong>, register for
              Senecentre contests or casual walks, ask execs questions directly, or upload a photo
              into our side challenges for prizes—without needing to sign up for an in-person event.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#events"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-emerald-950 bg-emerald-700 px-5 py-3 text-sm font-extrabold text-white shadow-[3px_3px_0px_#062c20] transition hover:bg-emerald-800"
              >
                <Calendar className="h-4 w-4" />
                Next Events & Register
              </a>
              <a
                href="#challenges"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-emerald-950 bg-amber-300 px-5 py-3 text-sm font-extrabold text-emerald-950 shadow-[3px_3px_0px_#062c20] transition hover:bg-amber-200"
              >
                <Trophy className="h-4 w-4" />
                Photo Side Challenges
              </a>
              <a
                href="#questions"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-emerald-950 bg-[#FAF7EE] px-4 py-3 text-sm font-extrabold text-emerald-950 hover:bg-emerald-50"
              >
                <HelpCircle className="h-4 w-4" />
                Ask / Discord
              </a>
            </div>
          </div>

          {/* Quick Hub Card */}
          <div className="rounded-3xl border-2 border-emerald-950 bg-[#E6F4EA] p-6 text-center">
            <GooseBadge className="mx-auto h-24 w-24" />
            <h2 className="font-display mt-3 text-2xl font-bold text-emerald-950">
              Everything in one spot
            </h2>
            <ul className="mt-4 space-y-2.5 text-left text-xs font-bold text-emerald-950/90">
              <li className="rounded-xl border border-emerald-950/20 bg-white px-3 py-2">
                1. See upcoming events & register via SSF
              </li>
              <li className="rounded-xl border border-emerald-950/20 bg-white px-3 py-2">
                2. Upload campus photos to win side-challenge prizes
              </li>
              <li className="rounded-xl border border-emerald-950/20 bg-white px-3 py-2">
                3. Ask questions & meet people before going
              </li>
            </ul>
            <a
              href={CLUB_LINKS.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-emerald-950 bg-white py-2.5 text-xs font-extrabold text-emerald-950 hover:bg-amber-100"
            >
              {CLUB_LINKS.instagramHandle}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        <EventsSection
          events={events}
          visitorName={visitorName}
          onToggleGoing={handleToggleGoing}
          onAddBuddyNote={handleAddBuddyNote}
          onWaveBuddyNote={handleWaveBuddyNote}
        />

        <SideChallenges
          challenges={challenges}
          visitorName={visitorName}
          onAddEntry={handleAddChallengeEntry}
          onVoteEntry={handleVoteChallengeEntry}
        />

        <QuestionsSection
          questions={questions}
          visitorName={visitorName}
          onAskQuestion={handleAskQuestion}
          onAnswerQuestion={handleAnswerQuestion}
        />

        <ArchiveAndLore />
      </main>

      <footer className="mt-16 border-t-2 border-emerald-950 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-xs font-bold text-emerald-900 sm:px-6">
          <span>
            {CLUB_LINKS.clubName} • {CLUB_LINKS.campus}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={CLUB_LINKS.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-emerald-700"
            >
              Instagram ({CLUB_LINKS.instagramHandle})
            </a>
            <a
              href={CLUB_LINKS.ssfPortalUrl}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-emerald-700"
            >
              SSF Portal
            </a>
            <a href={`mailto:${CLUB_LINKS.ssfEmail}`} className="underline hover:text-emerald-700">
              {CLUB_LINKS.ssfEmail}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
