import type { ImageMetadata } from 'astro';
import noteAiPreview from '../assets/Cuplikan layar 2026-12-17 201149.png';

export const BUILD_TYPES = {
  'ai-assisted': {
    label: 'Collaborative project with AI',
    isSolo: false,
  },
  solo: {
    label: 'Projects without AI',
    isSolo: true,
  },
} as const;

export type BuildType = keyof typeof BUILD_TYPES;

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  buildType: BuildType;
  stackLabel: string;
  summary: string;
  tags: string[];
  repoUrl: string;
  image: ImageMetadata | null;
  imageAlt: string;
  previewKind: 'noteai' | 'launcher' | 'catalog';
}

export const projects: ProjectItem[] = [
  {
    id: 'noteai-task-terminal',
    title: 'NoteAI Task Terminal',
    category: 'Desktop Application',
    buildType: 'ai-assisted',
    stackLabel: '.NET 10 · Avalonia UI · Ollama',
    summary:
      'Cross-platform desktop utility that converts natural-language prompts into terminal actions, reading system info and scaffolding file structures via a local Ollama model.',
    tags: ['.NET 10', 'Avalonia UI', 'C#', 'Ollama'],
    repoUrl: 'https://github.com/Rinwikun/NoteAITask',
    image: noteAiPreview,
    imageAlt: 'NoteAI Task Terminal application interface preview',
    previewKind: 'noteai',
  },
  {
    id: 'launchermb',
    title: 'LauncherMB',
    category: 'Desktop Application',
    buildType: 'ai-assisted',
    stackLabel: 'Electron · Node.js · 3D Skin',
    summary:
      'Custom Minecraft launcher with live 3D skin previews, automatic version discovery, and detached one-click launching without leaving a console window open.',
    tags: ['Electron', 'Node.js', 'skinview3d', 'JavaScript'],
    repoUrl: 'https://github.com/Rinwikun',
    image: null,
    imageAlt: 'LauncherMB interface preview',
    previewKind: 'launcher',
  },
  {
    id: 'katalog-produk',
    title: 'Katalog Produk',
    category: 'Web Application',
    buildType: 'ai-assisted',
    stackLabel: 'Astro · REST API · JavaScript',
    summary:
      'Interactive SME furniture catalog powered by a REST API with real-time search, category and Rupiah price filtering, and direct WhatsApp ordering.',
    tags: ['Astro', 'REST API', 'JavaScript', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Rinwikun',
    image: null,
    imageAlt: 'Katalog Produk web interface preview',
    previewKind: 'catalog',
  },
];
