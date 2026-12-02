import type { Presentation, Slide } from './types';

const slideTypes = new Set(['hero', 'problem', 'features', 'charts', 'prompt-toggle', 'terminal', 'cta']);
const record = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const text = (value: unknown) => typeof value === 'string';
const number = (value: unknown) => typeof value === 'number' && Number.isFinite(value);
const list = (value: unknown, predicate: (entry: unknown) => boolean) =>
  Array.isArray(value) && value.every(predicate);
const fields = (value: unknown, ...keys: string[]) => record(value) && keys.every(key => text(value[key]));

function validSlide(value: unknown): value is Slide {
  if (!record(value) || !text(value.id) || !text(value.title) ||
      typeof value.type !== 'string' || !slideTypes.has(value.type) ||
      (value.subtitle !== undefined && !text(value.subtitle))) return false;

  switch (value.type) {
    case 'features':
      return value.features === undefined || list(value.features, entry => fields(entry, 'icon', 'title', 'description'));
    case 'charts':
      return (value.demographics === undefined || list(value.demographics, entry =>
        record(entry) && fields(entry, 'level', 'label') && number(entry.timeSaved))) &&
        (value.velocityData === undefined || list(value.velocityData, entry =>
          record(entry) && [entry.week, entry.traditional, entry.claudeCode].every(number)));
    case 'prompt-toggle':
      return record(value.prompts) && fields(value.prompts.bad, 'title', 'prompt', 'feedback') &&
        record(value.prompts.good) && fields(value.prompts.good, 'title', 'prompt', 'feedback') &&
        list(value.prompts.good.highlights, text);
    case 'terminal':
      return value.terminalData === undefined || list(value.terminalData, entry =>
        record(entry) && text(entry.command) && list(entry.output, text) &&
        (entry.fileModified === undefined || text(entry.fileModified)) &&
        (entry.fileContent === undefined || text(entry.fileContent)));
    case 'cta':
      return record(value.ctaData) && fields(value.ctaData, 'primaryBtnText', 'secondaryBtnText') &&
        list(value.ctaData.steps, entry => fields(entry, 'title', 'description'));
    default:
      return true;
  }
}

export function importDeck(raw: unknown, id: string): Presentation {
  if (!record(raw) || typeof raw.title !== 'string' || !raw.title.trim() ||
      !Array.isArray(raw.slides) || !raw.slides.length) {
    throw new Error('Enter a title and at least one slide.');
  }
  const slides = raw.slides.map((entry: unknown, index: number) => {
    if (!validSlide(entry)) throw new Error(`Check the type and fields for slide ${index + 1}.`);
    return entry;
  });
  const fallback = (value: unknown, defaultValue: string) => typeof value === 'string' ? value : defaultValue;
  const tags = Array.isArray(raw.tags) ? raw.tags.filter((tag): tag is string => typeof tag === 'string') : ['Custom'];
  return {
    id, slides, tags, slideCount: slides.length, title: raw.title.trim(),
    subtitle: fallback(raw.subtitle, ''), author: fallback(raw.author, 'Presenter'),
    role: fallback(raw.role, ''), duration: fallback(raw.duration, 'Custom'),
    category: fallback(raw.category, 'Custom Uploads'), lastModified: fallback(raw.lastModified, 'Just now'),
  };
}
