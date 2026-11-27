export interface BuddyNote {
  id: string;
  author: string;
  program: string;
  note: string;
  waves: number;
}

export interface ClubEvent {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  meetSpot: string;
  description: string;
  vibeTag: string;
  perks: string;
  rsvpLink?: string;
  mapLink?: string;
  attendees: string[];
  buddyNotes: BuddyNote[];
}

export interface ChallengeEntry {
  id: string;
  author: string;
  program: string;
  submission: string;
  imageUrl?: string;
  votes: number;
  createdAt: string;
}

export interface SideChallenge {
  id: string;
  title: string;
  prize: string;
  deadline: string;
  prompt: string;
  howToSubmit: string;
  entries: ChallengeEntry[];
}

export interface ClubQuestion {
  id: string;
  author: string;
  question: string;
  answer?: string;
  askedAt: string;
}

export interface ArchiveMoment {
  id: string;
  eventTitle: string;
  dateLabel: string;
  location: string;
  highlight: string;
  winnerNote: string;
  accentColor: string;
}
