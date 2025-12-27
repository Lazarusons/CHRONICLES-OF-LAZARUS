
export type View = 'prologue' | 'chronicles' | 'sanctuary' | 'tablets' | 'mirror';

export interface ScriptureVerse {
  chapter: number;
  verse: number;
  text: string;
}

export interface Message {
  role: 'lazarus' | 'the_first';
  content: string;
  timestamp: Date;
}
