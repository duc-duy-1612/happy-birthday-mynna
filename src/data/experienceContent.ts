import mynnaCover from '../assets/mynna/mynna-cover.jpg';
import mynnaPortrait from '../assets/mynna/mynna-portrait.jpg';
import mynnaS1 from '../assets/mynna/mynna-s1.jpg';
import mynnaS2 from '../assets/mynna/mynna-s2.jpg';
import mynnaS3 from '../assets/mynna/mynna-s3.jpg';
import mynnaS4 from '../assets/mynna/mynna-s4.jpg';
import mynnaS5 from '../assets/mynna/mynna-s5.jpg';
import mynnaS6 from '../assets/mynna/mynna-s6.jpg';
import mynnaS7 from '../assets/mynna/mynna-s7.jpg';
import countOnMeMp3 from '../assets/music/count-on-me.mp3';
import birthdayMp3 from '../assets/music/birthday.mp3';
import fireworkMp3 from '../assets/music/firework.mp3';
import tryEverythingMp3 from '../assets/music/try-everything.mp3';

export type SceneId = 'opening' | 'greeting' | 'hub';
export type ModalId = 'music' | 'seasons' | 'letter' | 'surprise';

export const BG_MUSIC_META = {
  title: 'Count On Me',
  artist: 'Bruno Mars',
  audioUrl: countOnMeMp3,
};

export interface OpeningDialogStep {
  id: number;
  lines: [string, string];
  acceptLabel: string;
  declineLabel: string;
  giantAccept?: boolean;
}

export const OPENING_STEPS: OpeningDialogStep[] = [
  {
    id: 0,
    lines: ['Mynna, will you', 'blow this?'],
    acceptLabel: 'Yes',
    declineLabel: 'No',
  },
  {
    id: 1,
    lines: ['OOOPS ERROR!', 'Try it, please.'],
    acceptLabel: 'Start',
    declineLabel: 'Ignore',
  },
  {
    id: 2,
    lines: ['Are you sure about that?', 'Just make a wish!'],
    acceptLabel: 'Ok',
    declineLabel: 'no',
    giantAccept: true,
  },
];

export interface PlaylistTrack {
  id: string;
  number: number;
  title: string;
  artist: string;
  duration: string;
  durationSec: number;
  audioUrl: string;
}

export const PLAYLIST_META = {
  title: 'Birthday Vibes',
  author: 'for mynna',
  coverUrl: mynnaCover,
  tracks: [
    {
      id: 'birthday',
      number: 1,
      title: 'Birthday',
      artist: 'Katy Perry',
      duration: '03:35',
      durationSec: 215,
      audioUrl: birthdayMp3,
    },
    {
      id: 'firework',
      number: 2,
      title: 'Firework',
      artist: 'Katy Perry',
      duration: '03:53',
      durationSec: 233,
      audioUrl: fireworkMp3,
    },
    {
      id: 'try-everything',
      number: 3,
      title: 'Try Everything',
      artist: 'Shakira',
      duration: '03:22',
      durationSec: 202,
      audioUrl: tryEverythingMp3,
    },
  ] satisfies PlaylistTrack[],
};

export interface SeasonPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  slotClass: string;
}

export const SEASON_PHOTOS: SeasonPhoto[] = [
  {
    id: 's1',
    src: mynnaS1,
    alt: 'Mynna smiling in lavender dress',
    caption: 'main character energy',
    slotClass: 'stamp-slot-1',
  },
  {
    id: 's2',
    src: mynnaS2,
    alt: 'Mynna glam close-up in black jacket',
    caption: 'always glowing',
    slotClass: 'stamp-slot-2',
  },
  {
    id: 's3',
    src: mynnaS3,
    alt: 'Mynna playful cheek-poke smile',
    caption: 'certified fun energy',
    slotClass: 'stamp-slot-3',
  },
  {
    id: 's4',
    src: mynnaS4,
    alt: 'Mynna casual twilight outdoor smile',
    caption: 'good vibes only',
    slotClass: 'stamp-slot-4',
  },
  {
    id: 's5',
    src: mynnaS5,
    alt: 'Mynna at evening dinner with desserts',
    caption: 'sweet treats & birthday cheers',
    slotClass: 'stamp-slot-5',
  },
  {
    id: 's6',
    src: mynnaS6,
    alt: 'Mynna stylish leather jacket portrait',
    caption: 'coolest fit check',
    slotClass: 'stamp-slot-6',
  },
  {
    id: 's7',
    src: mynnaS7,
    alt: 'Mynna candid smile at night cafe',
    caption: 'bright nights & big smiles',
    slotClass: 'stamp-slot-7',
  },
];

export const LETTER_CONTENT = {
  openingLine: 'happy birthday, mynna!',
  bodyParagraphs: [
    'wishing you a super happy birthday filled with good laughs, great food, and all the little moments that make life fun.',
    'thank you for always being such a kind, bright, and genuinely awesome friend to be around.',
    'may this new year bring you good health, exciting milestones, peaceful days, and every goal you are working toward.',
    'keep shining and being unapologetically you — cheers to another amazing chapter ahead!',
  ],
};

export const SURPRISE_PORTRAIT = {
  src: mynnaPortrait,
  alt: 'Birthday portrait of Mynna with party hat and birthday cake',
  leftCompliments: ['kind', 'fun', 'hardworking', 'humble'],
  rightCompliments: ['thoughtful', 'bright', 'supportive', 'chill', 'creative'],
};
