import type { EnvId } from './catalog';

export type ParticleKind = 'petal' | 'bubble' | 'dust' | 'leaf' | 'smoke' | 'ember';

export interface Environment {
  id: EnvId;
  name: string;
  campaign: string;
  /** featured fragrance slug for the hero */
  featured: string;
  bg: [string, string, string];
  glow: string;
  accent: string;
  text: string;
  muted: string;
  liquid: string;
  dark: boolean;
  particles: ParticleKind[];
  particleColors: string[];
}

export const ENVIRONMENTS: Environment[] = [
  {
    id: 'amber',
    name: 'Golden Amber',
    campaign: 'Saffron light. Molten gold.',
    featured: 'baccarat-rouge-540',
    bg: ['#1a0d04', '#5a2c0a', '#c47a2c'],
    glow: 'rgba(255,170,70,0.55)',
    accent: '#f2c27b',
    text: '#fff3e0',
    muted: 'rgba(255,236,210,0.72)',
    liquid: 'rgba(214,120,48,0.78)',
    dark: true,
    particles: ['ember', 'dust'],
    particleColors: ['#ffcf7a', '#ff9a3c', '#ffe7b0'],
  },
  {
    id: 'rose',
    name: 'Romantic Rose',
    campaign: 'Velvet petals after dark.',
    featured: 'valentino',
    bg: ['#14030a', '#4a0a1c', '#9e1b34'],
    glow: 'rgba(255,60,90,0.45)',
    accent: '#e8c27a',
    text: '#fff0f2',
    muted: 'rgba(255,225,230,0.72)',
    liquid: 'rgba(200,40,70,0.7)',
    dark: true,
    particles: ['petal', 'dust'],
    particleColors: ['#c3163a', '#e8395b', '#7d0a24', '#f2c27b'],
  },
  {
    id: 'ocean',
    name: 'Ocean Breeze',
    campaign: 'Salt air. Silver light.',
    featured: 'jo-malone-wood-sage-sea-salt',
    bg: ['#020c18', '#0a2e52', '#1b7fa6'],
    glow: 'rgba(80,200,255,0.45)',
    accent: '#cfe7f2',
    text: '#effaff',
    muted: 'rgba(215,240,250,0.72)',
    liquid: 'rgba(90,170,210,0.55)',
    dark: true,
    particles: ['bubble'],
    particleColors: ['#bfefff', '#7fd4f5', '#ffffff'],
  },
  {
    id: 'vanilla',
    name: 'Vanilla Luxury',
    campaign: 'Cream silk & golden dust.',
    featured: 'yum-boujee-marshmallow',
    bg: ['#fbf5ea', '#efdfc4', '#d9bd8e'],
    glow: 'rgba(255,235,190,0.9)',
    accent: '#9b7432',
    text: '#2a1d0e',
    muted: 'rgba(60,42,20,0.72)',
    liquid: 'rgba(240,215,170,0.75)',
    dark: false,
    particles: ['dust', 'petal'],
    particleColors: ['#c9a25c', '#e9cf9a', '#fff6e3', '#f3c7c9'],
  },
  {
    id: 'forest',
    name: 'Wild Forest',
    campaign: 'Sage, cedar & morning mist.',
    featured: 'y-by-ysl',
    bg: ['#020a06', '#0d2b1a', '#2f5e34'],
    glow: 'rgba(160,220,120,0.35)',
    accent: '#d8c27a',
    text: '#f0f7ec',
    muted: 'rgba(225,240,220,0.72)',
    liquid: 'rgba(150,180,90,0.6)',
    dark: true,
    particles: ['leaf', 'dust'],
    particleColors: ['#4f8a3c', '#7fb55a', '#2e5a25', '#d8c27a'],
  },
  {
    id: 'midnight',
    name: 'Midnight Elegance',
    campaign: 'Violet smoke. A single spotlight.',
    featured: 'libre',
    bg: ['#06030f', '#22104a', '#5b2a9a'],
    glow: 'rgba(170,110,255,0.45)',
    accent: '#e2c17c',
    text: '#f6f0ff',
    muted: 'rgba(235,225,255,0.72)',
    liquid: 'rgba(120,70,200,0.7)',
    dark: true,
    particles: ['smoke', 'dust'],
    particleColors: ['#b08cff', '#7a4fd6', '#e2c17c', '#ffffff'],
  },
];

export const ENV_BY_ID = Object.fromEntries(ENVIRONMENTS.map((e) => [e.id, e])) as Record<EnvId, Environment>;
