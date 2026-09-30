'use client';

export interface BollywoodSong {
  id: string;
  title: string;
  movie: string;
  year: string;
  singer: string;
  mood: string;
  hindiTitle: string;
  bpm: number;
  melody: { note: string; dur: number; octave?: number }[];
}

// Frequencies for notes
const NOTE_FREQS: Record<string, number> = {
  C: 261.63,
  'C#': 277.18,
  D: 293.66,
  'D#': 311.13,
  E: 329.63,
  F: 349.23,
  'F#': 369.99,
  G: 392.0,
  'G#': 415.3,
  A: 440.0,
  'A#': 466.16,
  B: 493.88,
  REST: 0,
};

export const BOLLYWOOD_PLAYLIST: BollywoodSong[] = [
  {
    id: 'tujhe-dekha',
    title: 'Tujhe Dekha Toh Yeh Jaana Sanam',
    hindiTitle: 'तुझे देखा तो ये जाना सनम',
    movie: 'Dilwale Dulhania Le Jayenge',
    year: '1995',
    singer: 'Kumar Sanu & Lata Mangeshkar',
    mood: 'Romantic Nostalgia (Mandolin Hook)',
    bpm: 88,
    melody: [
      // Iconic mandolin opening & chorus hook
      { note: 'E', dur: 0.5, octave: 1 },
      { note: 'F#', dur: 0.5, octave: 1 },
      { note: 'G', dur: 0.75, octave: 1 },
      { note: 'A', dur: 0.5, octave: 1 },
      { note: 'G', dur: 0.5, octave: 1 },
      { note: 'F#', dur: 0.5, octave: 1 },
      { note: 'E', dur: 0.75, octave: 1 },
      { note: 'REST', dur: 0.25 },
      { note: 'D', dur: 0.5, octave: 1 },
      { note: 'E', dur: 0.5, octave: 1 },
      { note: 'F#', dur: 0.75, octave: 1 },
      { note: 'G', dur: 0.5, octave: 1 },
      { note: 'F#', dur: 0.5, octave: 1 },
      { note: 'E', dur: 0.5, octave: 1 },
      { note: 'D', dur: 0.75, octave: 1 },
      { note: 'REST', dur: 0.3 },
      // Tujhe dekha toh yeh jaana sanam
      { note: 'B', dur: 0.6, octave: 0 },
      { note: 'E', dur: 0.6, octave: 1 },
      { note: 'E', dur: 0.6, octave: 1 },
      { note: 'F#', dur: 0.4, octave: 1 },
      { note: 'G', dur: 0.8, octave: 1 },
      { note: 'F#', dur: 0.5, octave: 1 },
      { note: 'E', dur: 0.5, octave: 1 },
      { note: 'D', dur: 0.8, octave: 1 },
      { note: 'REST', dur: 0.4 },
    ],
  },
  {
    id: 'pehla-nasha',
    title: 'Pehla Nasha, Pehla Khumaar',
    hindiTitle: 'पहला नशा, पहला खुमार',
    movie: 'Jo Jeeta Wohi Sikandar',
    year: '1992',
    singer: 'Udit Narayan & Sadhana Sargam',
    mood: 'Dreamy Slow-Motion Spring',
    bpm: 80,
    melody: [
      // Iconic piano intro chords & vocal line
      { note: 'C', dur: 0.75, octave: 1 },
      { note: 'E', dur: 0.5, octave: 1 },
      { note: 'G', dur: 0.75, octave: 1 },
      { note: 'B', dur: 0.5, octave: 1 },
      { note: 'A', dur: 0.75, octave: 1 },
      { note: 'G', dur: 0.5, octave: 1 },
      { note: 'E', dur: 0.75, octave: 1 },
      { note: 'REST', dur: 0.3 },
      { note: 'F', dur: 0.6, octave: 1 },
      { note: 'G', dur: 0.6, octave: 1 },
      { note: 'A', dur: 0.8, octave: 1 },
      { note: 'G', dur: 0.5, octave: 1 },
      { note: 'F', dur: 0.5, octave: 1 },
      { note: 'E', dur: 0.9, octave: 1 },
      { note: 'REST', dur: 0.4 },
    ],
  },
  {
    id: 'chaiyya-chaiyya',
    title: 'Chaiyya Chaiyya',
    hindiTitle: 'छैया छैया',
    movie: 'Dil Se',
    year: '1998',
    singer: 'Sukhwinder Singh & Sapna Awasthi',
    mood: 'Train Roof High Energy Dholak',
    bpm: 104,
    melody: [
      // Chal chaiyya chaiyya chaiyya
      { note: 'A', dur: 0.35, octave: 0 },
      { note: 'C', dur: 0.35, octave: 1 },
      { note: 'D', dur: 0.5, octave: 1 },
      { note: 'D', dur: 0.5, octave: 1 },
      { note: 'C', dur: 0.35, octave: 1 },
      { note: 'D', dur: 0.5, octave: 1 },
      { note: 'F', dur: 0.5, octave: 1 },
      { note: 'E', dur: 0.35, octave: 1 },
      { note: 'D', dur: 0.5, octave: 1 },
      { note: 'C', dur: 0.35, octave: 1 },
      { note: 'A', dur: 0.6, octave: 0 },
      { note: 'REST', dur: 0.25 },
      { note: 'D', dur: 0.4, octave: 1 },
      { note: 'D', dur: 0.4, octave: 1 },
      { note: 'F', dur: 0.4, octave: 1 },
      { note: 'G', dur: 0.6, octave: 1 },
      { note: 'F', dur: 0.4, octave: 1 },
      { note: 'D', dur: 0.6, octave: 1 },
      { note: 'REST', dur: 0.3 },
    ],
  },
  {
    id: 'kuch-kuch-hota-hai',
    title: 'Kuch Kuch Hota Hai (Title Track)',
    hindiTitle: 'कुछ कुछ होता है',
    movie: 'Kuch Kuch Hota Hai',
    year: '1998',
    singer: 'Udit Narayan & Alka Yagnik',
    mood: '90s College Romance & Friendship',
    bpm: 84,
    melody: [
      // Tum paas aaye, yun muskuraye
      { note: 'G', dur: 0.5, octave: 0 },
      { note: 'C', dur: 0.75, octave: 1 },
      { note: 'D', dur: 0.5, octave: 1 },
      { note: 'E', dur: 0.8, octave: 1 },
      { note: 'REST', dur: 0.25 },
      { note: 'E', dur: 0.5, octave: 1 },
      { note: 'F', dur: 0.5, octave: 1 },
      { note: 'E', dur: 0.5, octave: 1 },
      { note: 'D', dur: 0.8, octave: 1 },
      { note: 'REST', dur: 0.3 },
      { note: 'C', dur: 0.5, octave: 1 },
      { note: 'D', dur: 0.5, octave: 1 },
      { note: 'E', dur: 0.5, octave: 1 },
      { note: 'D', dur: 0.5, octave: 1 },
      { note: 'C', dur: 0.75, octave: 1 },
      { note: 'B', dur: 0.5, octave: 0 },
      { note: 'C', dur: 1.0, octave: 1 },
      { note: 'REST', dur: 0.5 },
    ],
  },
  {
    id: 'suraj-hua-maddham',
    title: 'Suraj Hua Maddham',
    hindiTitle: 'सूरज हुआ मद्धम, चाँद जलने लगा',
    movie: 'Kabhi Khushi Kabhie Gham',
    year: '2001',
    singer: 'Sonu Nigam & Alka Yagnik',
    mood: 'Early 2000s Pyramids & Flowing Chiffon',
    bpm: 76,
    melody: [
      // Suraj hua maddham, chand jalne laga
      { note: 'A', dur: 0.6, octave: 0 },
      { note: 'C', dur: 0.6, octave: 1 },
      { note: 'D', dur: 0.8, octave: 1 },
      { note: 'REST', dur: 0.2 },
      { note: 'E', dur: 0.5, octave: 1 },
      { note: 'D', dur: 0.5, octave: 1 },
      { note: 'C', dur: 0.5, octave: 1 },
      { note: 'D', dur: 0.8, octave: 1 },
      { note: 'REST', dur: 0.3 },
      { note: 'F', dur: 0.6, octave: 1 },
      { note: 'E', dur: 0.5, octave: 1 },
      { note: 'D', dur: 0.5, octave: 1 },
      { note: 'C', dur: 0.8, octave: 1 },
      { note: 'B', dur: 0.5, octave: 0 },
      { note: 'A', dur: 1.1, octave: 0 },
      { note: 'REST', dur: 0.5 },
    ],
  },
  {
    id: 'chura-ke-dil-mera',
    title: 'Chura Ke Dil Mera',
    hindiTitle: 'चुरा के दिल मेरा गोरिया चली',
    movie: 'Main Khiladi Tu Anari',
    year: '1994',
    singer: 'Kumar Sanu & Alka Yagnik',
    mood: 'Leopard Print & Breezy 90s Groove',
    bpm: 96,
    melody: [
      // Chura ke dil mera goriya chali
      { note: 'D', dur: 0.4, octave: 1 },
      { note: 'F#', dur: 0.4, octave: 1 },
      { note: 'A', dur: 0.6, octave: 1 },
      { note: 'A', dur: 0.4, octave: 1 },
      { note: 'B', dur: 0.6, octave: 1 },
      { note: 'A', dur: 0.4, octave: 1 },
      { note: 'G', dur: 0.6, octave: 1 },
      { note: 'F#', dur: 0.4, octave: 1 },
      { note: 'E', dur: 0.7, octave: 1 },
      { note: 'REST', dur: 0.25 },
      { note: 'E', dur: 0.4, octave: 1 },
      { note: 'F#', dur: 0.4, octave: 1 },
      { note: 'G', dur: 0.5, octave: 1 },
      { note: 'F#', dur: 0.4, octave: 1 },
      { note: 'E', dur: 0.4, octave: 1 },
      { note: 'D', dur: 0.8, octave: 1 },
      { note: 'REST', dur: 0.4 },
    ],
  },
];

class BollywoodMusicPlayer {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private currentTrackIndex: number = 0;
  private volume: number = 0.35;
  private isMuted: boolean = false;
  private currentNoteTimeout: NodeJS.Timeout | null = null;
  private noteStep: number = 0;
  private listeners: (() => void)[] = [];

  constructor() {
    if (typeof window !== 'undefined') {
      const storedVol = localStorage.getItem('desi_bolly_vol');
      if (storedVol) this.volume = parseFloat(storedVol);
    }
  }

  private initCtx() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public subscribe(cb: () => void) {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }

  private notify() {
    this.listeners.forEach((l) => l());
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getCurrentSong(): BollywoodSong {
    return BOLLYWOOD_PLAYLIST[this.currentTrackIndex];
  }

  public getVolume(): number {
    return this.volume;
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (typeof window !== 'undefined') {
      localStorage.setItem('desi_bolly_vol', String(this.volume));
    }
    this.notify();
  }

  public play() {
    const ctx = this.initCtx();
    if (!ctx) return;
    this.isPlaying = true;
    this.noteStep = 0;
    this.scheduleNextNote();
    this.notify();
  }

  public pause() {
    this.isPlaying = false;
    if (this.currentNoteTimeout) {
      clearTimeout(this.currentNoteTimeout);
      this.currentNoteTimeout = null;
    }
    this.notify();
  }

  public togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  public nextTrack() {
    this.pause();
    this.currentTrackIndex = (this.currentTrackIndex + 1) % BOLLYWOOD_PLAYLIST.length;
    this.play();
  }

  public prevTrack() {
    this.pause();
    this.currentTrackIndex = (this.currentTrackIndex - 1 + BOLLYWOOD_PLAYLIST.length) % BOLLYWOOD_PLAYLIST.length;
    this.play();
  }

  public selectTrack(index: number) {
    this.pause();
    this.currentTrackIndex = index % BOLLYWOOD_PLAYLIST.length;
    this.play();
  }

  private scheduleNextNote() {
    if (!this.isPlaying) return;
    const song = this.getCurrentSong();
    if (!song || !song.melody || song.melody.length === 0) return;

    const item = song.melody[this.noteStep % song.melody.length];
    const durationSec = item.dur * (60 / song.bpm) * 1.5;

    if (item.note !== 'REST') {
      this.playTone(item.note, item.octave || 0, durationSec);
    }

    this.noteStep++;
    this.currentNoteTimeout = setTimeout(() => {
      this.scheduleNextNote();
    }, durationSec * 1000);
  }

  private playTone(note: string, octave: number, duration: number) {
    const ctx = this.ctx;
    if (!ctx || this.volume <= 0) return;

    const baseFreq = NOTE_FREQS[note];
    if (!baseFreq) return;

    const freq = baseFreq * Math.pow(2, octave);
    const t = ctx.currentTime;

    // Master Note Gain
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume * 0.22, t);
    masterGain.gain.exponentialRampToValueAtTime(0.001, t + duration * 0.95);
    masterGain.connect(ctx.destination);

    // Warm Retro Melody Oscillator (Accordion / Sitar / Synth lead vibe)
    const osc1 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, t);

    // Filter to give warm analog vintage tape warmth
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, t);
    filter.frequency.exponentialRampToValueAtTime(600, t + duration);

    // Secondary sub-harmonics for that warm 90s Bollywood cassette richness
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 0.5, t);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.12, t);

    osc1.connect(filter);
    filter.connect(masterGain);
    osc2.connect(osc2Gain);
    osc2Gain.connect(masterGain);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + duration);
    osc2.stop(t + duration);

    // Subtle rhythmic tabla beat on every second note
    if (this.noteStep % 2 === 0) {
      this.playTablaThump(t);
    }
  }

  private playTablaThump(t: number) {
    const ctx = this.ctx;
    if (!ctx || this.volume <= 0) return;

    // Dagga (Low tabla bass pitch-bend)
    const dagga = ctx.createOscillator();
    const daggaGain = ctx.createGain();
    dagga.type = 'sine';
    dagga.frequency.setValueAtTime(140, t);
    dagga.frequency.exponentialRampToValueAtTime(65, t + 0.18);

    daggaGain.gain.setValueAtTime(this.volume * 0.18, t);
    daggaGain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

    dagga.connect(daggaGain);
    daggaGain.connect(ctx.destination);

    dagga.start(t);
    dagga.stop(t + 0.2);
  }
}

export const bollywoodRadio = typeof window !== 'undefined' ? new BollywoodMusicPlayer() : ({} as BollywoodMusicPlayer);
