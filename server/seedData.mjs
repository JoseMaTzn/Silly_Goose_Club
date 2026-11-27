export const INITIAL_DB_STATE = {
  events: [
    {
      id: 'ev-laugh',
      title: 'Senecentre Laugh or Lose + Quirk Night',
      dateLabel: 'Next Event',
      timeLabel: '1:30 PM – 3:00 PM',
      meetSpot: 'Newnham Campus • Senecentre',
      description:
        'Step up and try not to crack a smile while other students deliver deadpan stories, bad jokes, or weirdly specific quirks. Just watching from the crowd is totally welcome.',
      vibeTag: 'Novelty Contest',
      perks: '$20 First Place Prize • Free to enter or watch',
      rsvpLink: 'https://clubs.ssfinc.ca/web/rsvp_boot?id=379487',
      attendees: ['Jose', 'Sam', 'Devika', 'Chris'],
      buddyNotes: [
        {
          id: 'bn-3',
          author: 'Chris',
          program: 'BUS • Sem 4',
          note: 'Strictly coming to watch and laugh from the back table—anyone else just spectating?',
          waves: 5,
        },
      ],
    },
    {
      id: 'ev-bee',
      title: 'Silly Spelling Bee & Talent Quirk Showcase',
      dateLabel: 'Coming Soon',
      timeLabel: 'TBA • Check IG',
      meetSpot: 'Newnham Campus • Senecentre',
      description:
        'An unserious spelling bee mixed with a 30-second hidden talent or quirk showcase. No prep needed—just sign up on SSF or show up with friends.',
      vibeTag: 'Games & Showcase',
      perks: 'Small cash/snack prizes • Spectators welcome',
      attendees: ['Jose', 'Elena', 'Marcus'],
      buddyNotes: [],
    },
    {
      id: 'ev-trail',
      title: 'Duncan Creek Trail Walk',
      dateLabel: 'Casual Meetup',
      timeLabel: '2:30 PM – 3:15 PM',
      meetSpot: 'Newnham Campus • Outside Building A',
      description:
        'A casual ~40-minute walk starting from Building A toward Old Cummer Bridge along Duncan Creek. Regular sneakers are fine—just an easy break between classes.',
      vibeTag: 'Outdoors',
      perks: 'Free • Low-key group walk',
      rsvpLink: 'https://clubs.ssfinc.ca/web/rsvp_boot?id=379489',
      mapLink:
        'https://www.google.com/maps/dir/Seneca+Polytechnic+Newnham+Campus,+1750+Finch+Ave+E,+North+York,+ON/Old+Cummer+Bridge,+North+York,+ON/',
      attendees: ['Jose', 'Maya', 'Liam', 'Priya'],
      buddyNotes: [
        {
          id: 'bn-1',
          author: 'Maya',
          program: 'ANI • Sem 3',
          note: 'Waiting by the Building A doors 10 mins early if anyone wants someone to walk over with!',
          waves: 4,
        },
      ],
    },
  ],
  challenges: [
    {
      id: 'ch-1',
      title: 'Worst 1-Liner That Actually Makes Someone Laugh',
      prize: '$10 Tims / Cafeteria Card',
      deadline: 'Open until next Senecentre night',
      prompt:
        'No in-person signup required. Drop your best original awful joke or deadpan Seneca one-liner below—most student votes takes the prize.',
      howToSubmit: 'Post your line (or a whiteboard/sticky-note photo) below',
      entries: [
        {
          id: 'ce-1',
          author: 'Liam',
          program: 'CPA • Sem 2',
          submission:
            'Newnham geese don’t pay tuition yet somehow they own 60% of the courtyard.',
          votes: 11,
          createdAt: '2h ago',
        },
        {
          id: 'ce-2',
          author: 'Priya',
          program: 'BTR • Sem 4',
          submission:
            'My GPA and the Building A escalators have one thing in common: neither works on Mondays.',
          votes: 14,
          createdAt: '5h ago',
        },
      ],
    },
    {
      id: 'ch-2',
      title: 'Most Dramatic Campus Goose Sighting',
      prize: '$10 Prize + IG Feature',
      deadline: 'Monthly',
      prompt:
        'Spot a goose doing something unnecessarily intimidating on campus? Snap a photo from a safe distance and upload it right here!',
      howToSubmit: 'Upload a campus photo + quick caption below',
      entries: [
        {
          id: 'ce-3',
          author: 'Maya',
          program: 'ANI • Sem 3',
          submission:
            'Saw one standing directly in front of the automatic doors waiting for someone to trigger the sensor for it.',
          votes: 9,
          createdAt: 'Yesterday',
        },
      ],
    },
    {
      id: 'ch-3',
      title: 'Weirdest Campus Find / Pitch a Contest',
      prize: 'Winner picks next game + $5 snack treat',
      deadline: 'Ongoing',
      prompt:
        'Found something funny around Newnham or have a wild game idea for the next Senecentre $20 night? Drop a photo or pitch below.',
      howToSubmit: 'Submit your pitch or photo below',
      entries: [
        {
          id: 'ce-4',
          author: 'Chris',
          program: 'BUS • Sem 4',
          submission:
            'PowerPoint Roulette: 60-second presentation on slides you have never seen before.',
          votes: 16,
          createdAt: '2 days ago',
        },
      ],
    },
  ],
  questions: [
    {
      id: 'q1',
      author: 'Samira (CPA Sem 1)',
      question: 'If I’m at Seneca@York or King, can I still come to Newnham events?',
      answer:
        '100%! Any SSF student from any campus is welcome at Newnham events and in the side challenges.',
      askedAt: 'Yesterday',
    },
    {
      id: 'q2',
      author: 'Devon (BSD Sem 3)',
      question: 'How do side challenge prizes get handed out?',
      answer:
        'We DM the winner on Instagram (@thesillygooseclub_seneca) or Discord to hand it off on campus (or send a digital gift card).',
      askedAt: '2 days ago',
    },
  ],
};
