/** Fixed vocabularies. The content schema and the pages both read from here. */

export const areas = [
  { name: 'Reliable AI', topics: 'hallucinations, failed agents, safe recovery' },
  { name: 'Efficient AI', topics: 'wasted GPU time, cheaper model serving' },
  { name: 'Accessible AI', topics: 'small offline models, Indian languages, weak networks' },
] as const;

export const areaNames = ['Reliable AI', 'Efficient AI', 'Accessible AI'] as const;

export const statuses = ['Proposed', 'Planned', 'Running', 'Published', 'Stopped'] as const;

/** Level-two headings a study file may use, in the order they are shown. */
export const studySections = [
  'Why it matters',
  'Method',
  'Results',
  'Limitations',
  'AI tools used',
] as const;

/** Headings that must have content before a study can be marked Published. */
export const requiredWhenPublished = ['Method', 'Results', 'Limitations', 'AI tools used'] as const;
