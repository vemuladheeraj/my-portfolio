export const GITHUB_USER = 'vemuladheeraj';
export const repoUrl = (name: string) => `https://github.com/${GITHUB_USER}/${name}`;

export type Visual = 'image' | 'phone' | 'cameras';

export interface FeaturedBuild {
  id: string;
  kicker: string;
  title: string;
  pitch: string;
  points: string[];
  stack: string[];
  repo?: string;
  visual: Visual;
  image?: string;
  imageAlt?: string;
  accent: string;
}

export const FEATURED_BUILDS: FeaturedBuild[] = [
  {
    id: 'skyfall',
    kicker: 'Android game · Unity',
    title: 'Operation Skyfall',
    pitch: 'An offline 3D drone-combat game for Android — built end to end, from flight physics to Play Store assets.',
    points: ['9 drones, 16 weapons, 8 battlefields', '12 game modes and 20 missions', '2-player local co-op, zero internet needed'],
    stack: ['Unity 6', 'C#', 'URP', 'Android · Vulkan'],
    repo: 'OperationSkyfall',
    visual: 'image',
    image: '/images/builds/skyfall-gameplay.jpg',
    imageAlt: 'Operation Skyfall gameplay: a drone at night with HUD, radar and weapon controls',
    accent: '#FF8A3D',
  },
  {
    id: 'smartexpenses',
    kicker: 'Android app · Personal finance',
    title: 'SmartExpenses',
    pitch: 'Reads your bank SMS, turns them into a clean expense tracker, and adds an AI coach — all processed on the device.',
    points: ['Parses Indian bank SMS with spam & transfer detection', 'Budgets, analytics and CSV/PDF export', 'Gemini-powered coach, biometric lock, 100% offline data'],
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Gemini API'],
    visual: 'phone',
    accent: '#C5F467',
  },
  {
    id: 'cctv',
    kicker: 'Android TV app',
    title: 'CCTV-TV',
    pitch: 'A multi-camera RTSP viewer for Android & Google TV that works around single-decoder limits on smart-TV chips.',
    points: ['Several live HEVC feeds on one screen', 'D-pad first navigation for a TV remote', 'Camera credentials encrypted with Keystore AES-GCM'],
    stack: ['Java', 'Media3 ExoPlayer', 'Android TV'],
    repo: 'CCTV-TV',
    visual: 'cameras',
    accent: '#3DD6C4',
  },
];

export interface SmallBuild {
  title: string;
  kicker: string;
  description: string;
  repo?: string;
  icon: 'shield' | 'chart' | 'users' | 'film';
}

export const MORE_BUILDS: SmallBuild[] = [
  {
    title: 'MarketAgent',
    kicker: 'Python · Quant research',
    description: 'A decision-support system for Indian index options that tests whether a trading edge actually exists.',
    repo: 'MarketAgent',
    icon: 'chart',
  },
  {
    title: 'SecureVault',
    kicker: 'Kotlin · Android',
    description: 'Local-only, zero-knowledge password manager with SQLCipher encryption at rest.',
    repo: 'SecureVault',
    icon: 'shield',
  },
  {
    title: 'Scorvio',
    kicker: 'TypeScript · Web game',
    description: 'A party game master for social deduction — rooms, secret roles, votes and dramatic reveals.',
    repo: 'scorvio',
    icon: 'users',
  },
  {
    title: 'EditPilot',
    kicker: 'Kotlin · In progress',
    description: 'An AI-powered video editor for Android, being built milestone by milestone.',
    repo: 'EditPilot',
    icon: 'film',
  },
];

