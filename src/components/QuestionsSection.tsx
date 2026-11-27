import { useState } from 'react';
import { Check, Copy, ExternalLink, HelpCircle, MessageCircle, Send } from 'lucide-react';
import { CLUB_FAQS, CLUB_LINKS } from '../data/clubData';
import type { ClubQuestion } from '../types';

interface QuestionsSectionProps {
  questions: ClubQuestion[];
  visitorName: string;
  onAskQuestion: (author: string, question: string) => void;
  onAnswerQuestion: (questionId: string, answer: string) => void;
}

export function QuestionsSection({
  questions,
  visitorName,
  onAskQuestion,
  onAnswerQuestion,
}: QuestionsSectionProps) {
  const [questionText, setQuestionText] = useState('');
  const [replyingId, setReplyingId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    onAskQuestion(visitorName.trim() || 'Seneca Student', questionText.trim());
    setQuestionText('');
  };

  const handleReplySubmit = (e: React.FormEvent, qId: string) => {
    e.preventDefault();
    if (!replyDraft.trim()) return;
    onAnswerQuestion(qId, replyDraft.trim());
    setReplyDraft('');
    setReplyingId(null);
  };

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(CLUB_LINKS.discordUrl);
      setCopiedDiscord(true);
      window.setTimeout(() => setCopiedDiscord(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section id="questions" className="scroll-mt-20">
      <div className="mb-6">
        <span className="inline-block rounded-full border-2 border-emerald-950 bg-amber-200 px-3 py-0.5 text-xs font-extrabold uppercase tracking-wide text-emerald-950">
          Questions & Discord
        </span>
        <h2 className="font-display mt-2 text-3xl font-bold text-emerald-950 sm:text-4xl">
          Ask anything or hop in the Discord
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-emerald-900/80">
          Wondering how events work, whether you can just watch, or looking for people to chat
          with before showing up? Ask here or join the Discord.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        {/* Left: FAQ + Discord Card */}
        <div className="space-y-4">
          <div className="rounded-3xl border-2 border-emerald-950 bg-[#5865F2] p-5 text-white shadow-[5px_5px_0px_#062c20]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-extrabold uppercase">
                <MessageCircle className="h-3.5 w-3.5" />
                Club Group Chat
              </span>
              <span className="text-xs font-bold text-indigo-100">Talk & make friends</span>
            </div>
            <h3 className="font-display mt-3 text-2xl font-bold">{CLUB_LINKS.discordLabel}</h3>
            <p className="mt-1 text-xs leading-relaxed text-indigo-100">
              Meet people before event day, ask questions anytime, and hear when new side
              challenges or Senecentre dates drop.
            </p>
            <div className="mt-4 flex gap-2">
              <a
                href={CLUB_LINKS.discordUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-emerald-950 bg-white px-3 py-2 text-xs font-extrabold text-emerald-950 hover:bg-indigo-50"
              >
                Join Discord
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyDiscord}
                className="inline-flex items-center gap-1 rounded-xl border-2 border-emerald-950 bg-indigo-950/40 px-3 py-2 text-xs font-bold text-white hover:bg-indigo-950/60"
              >
                {copiedDiscord ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedDiscord ? 'Copied' : 'Copy Link'}
              </button>
            </div>
          </div>

          <div className="space-y-3 rounded-3xl border-2 border-emerald-950 bg-white p-5 shadow-[5px_5px_0px_#062c20]">
            <h3 className="font-display flex items-center gap-2 text-xl font-bold text-emerald-950">
              <HelpCircle className="h-5 w-5 text-emerald-700" />
              Quick Answers
            </h3>
            {CLUB_FAQS.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-emerald-950/15 bg-[#FAF7EE] p-3.5"
              >
                <p className="text-xs font-extrabold text-emerald-950">{item.q}</p>
                <p className="mt-1 text-xs leading-relaxed text-emerald-900/85">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Live Question Board */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border-2 border-emerald-950 bg-white p-5 shadow-[5px_5px_0px_#062c20]">
          <div>
            <h3 className="font-display text-xl font-bold text-emerald-950">
              Ask the Club a Question
            </h3>
            <p className="mt-0.5 text-xs text-emerald-900/75">
              Posting as <span className="font-bold text-emerald-950">{visitorName}</span>
            </p>

            <form onSubmit={handleAsk} className="mt-3 flex gap-2">
              <input
                type="text"
                required
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="Ask about events, registering, prizes, or campus spots..."
                className="flex-1 rounded-xl border-2 border-emerald-950/20 bg-[#FAF7EE] px-3 py-2 text-xs font-medium text-emerald-950 focus:border-emerald-700 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-emerald-950 bg-emerald-700 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-emerald-800"
              >
                <Send className="h-3.5 w-3.5" />
                Ask
              </button>
            </form>

            <div className="mt-4 space-y-3">
              {questions.map((q) => (
                <div
                  key={q.id}
                  className="rounded-2xl border border-emerald-950/15 bg-[#FAF7EE] p-3.5"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold text-emerald-800/80">
                    <span>{q.author}</span>
                    <span>{q.askedAt}</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-emerald-950">{q.question}</p>

                  {q.answer ? (
                    <div className="mt-2 rounded-xl border border-emerald-950/15 bg-emerald-100/80 p-2.5 text-xs text-emerald-950">
                      <span className="font-extrabold text-emerald-900">Club Reply: </span>
                      {q.answer}
                    </div>
                  ) : (
                    <div className="mt-2">
                      {replyingId === q.id ? (
                        <form
                          onSubmit={(e) => handleReplySubmit(e, q.id)}
                          className="flex gap-2"
                        >
                          <input
                            type="text"
                            required
                            value={replyDraft}
                            onChange={(e) => setReplyDraft(e.target.value)}
                            placeholder="Write answer..."
                            className="flex-1 rounded-lg border border-emerald-950/25 bg-white px-2.5 py-1.5 text-xs text-emerald-950 focus:outline-none"
                          />
                          <button
                            type="submit"
                            className="rounded-lg bg-emerald-800 px-3 py-1.5 text-xs font-bold text-white"
                          >
                            Reply
                          </button>
                        </form>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setReplyingId(q.id)}
                          className="text-xs font-bold text-emerald-700 underline hover:text-emerald-950"
                        >
                          + Add answer
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <p className="border-t border-emerald-950/10 pt-3 text-xs text-emerald-900/75">
            Need official SSF help? Email{' '}
            <a href={`mailto:${CLUB_LINKS.ssfEmail}`} className="font-bold underline">
              {CLUB_LINKS.ssfEmail}
            </a>{' '}
            or DM{' '}
            <a
              href={CLUB_LINKS.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="font-bold underline"
            >
              {CLUB_LINKS.instagramHandle}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
