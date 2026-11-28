import fs from 'fs';
import path from 'path';

export interface ProjectItem {
  title?: string;
  tags: string[];
  technologies: string[];
  description?: string;
  image1?: string;
  image2?: string;
  liveUrl?: string;
  buttonLabel?: string;
  background?: string;
}

export interface NetworkItem {
  name?: string;
  description?: string;
  image?: string;
  url?: string;
  icon?: string;
  buttonLabel?: string;
  background?: string;
}

function parseListFile(fileName: string): Record<string, string>[] {
  const filePath = path.join(process.cwd(), fileName);
  if (!fs.existsSync(filePath)) {
    return [];
  }

  const raw = fs.readFileSync(filePath, 'utf-8');
  const lines = raw.split(/\r?\n/);

  const blocks: Record<string, string>[] = [];
  let current: Record<string, string> = {};
  let lastKey: string | null = null;

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith('#')) {
      continue;
    }

    if (trimmed === '---') {
      if (Object.keys(current).length > 0) {
        blocks.push(current);
        current = {};
      }
      lastKey = null;
      continue;
    }

    if (trimmed === '') {
      lastKey = null;
      continue;
    }

    const match = line.match(/^([a-zA-ZÀ-ÿ0-9_-]+)\s*:\s*(.*)$/);
    if (match) {
      const key = match[1].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const value = match[2].trim();
      current[key] = value;
      lastKey = key;
    } else if (lastKey) {
      // Allow multi-line continuation if a line has no key prefix
      current[lastKey] = current[lastKey] ? `${current[lastKey]} ${trimmed}` : trimmed;
    }
  }

  if (Object.keys(current).length > 0) {
    blocks.push(current);
  }

  return blocks;
}

function splitCommaList(value?: string): string[] {
  if (!value) return [];
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function nonEmpty(value?: string): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function isTruthy(value?: string): boolean {
  if (!value) return false;
  return ['oui', 'yes', 'true', '1'].includes(value.trim().toLowerCase());
}

export function getProjects(): ProjectItem[] {
  return parseListFile('projets.txt').map((entry) => ({
    title: nonEmpty(entry.titre ?? entry.title),
    tags: splitCommaList(entry.tags),
    technologies: splitCommaList(entry.technologies),
    description: nonEmpty(entry.description),
    image1: nonEmpty(entry.image1),
    image2: nonEmpty(entry.image2),
    liveUrl: nonEmpty(entry.lien ?? entry.url ?? entry.liveurl),
    buttonLabel: nonEmpty(entry.bouton ?? entry.button),
    background: nonEmpty(entry.fond ?? entry.background ?? entry.bg),
  }));
}

export function getNetworks(): NetworkItem[] {
  return parseListFile('reseaux.txt').map((entry) => ({
    name: nonEmpty(entry.nom ?? entry.name),
    description: nonEmpty(entry.description),
    image: nonEmpty(entry.image),
    url: nonEmpty(entry.lien ?? entry.url),
    icon: nonEmpty(entry.icone ?? entry.icon),
    buttonLabel: nonEmpty(entry.bouton ?? entry.button),
    background: nonEmpty(entry.fond ?? entry.background ?? entry.bg),
  }));
}
