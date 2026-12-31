/** Fixed vocabularies. The content schema and the pages both read from here. */

export const areas = [
  { name: 'Reliable AI', about: 'Why models hallucinate, how agents fail, and how they can recover safely.' },
  { name: 'Efficient AI', about: 'Where GPU time is wasted, and how to serve models for less.' },
  { name: 'Accessible AI', about: 'Small models that run offline, in Indian languages, on weak networks.' },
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
