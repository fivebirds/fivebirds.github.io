/** Fixed vocabularies. The content schema and the pages both read from here. */

export const areas = [
  {
    name: 'Reliable AI',
    about:
      'A model can state a wrong answer as confidently as a right one. An agent that acts on that answer can delete a file, send a message or run up a bill. We want to know when a system is about to fail, how to notice in time, and how to get back to a safe state.',
    topics: [
      'hallucinations',
      'knowing when a model is unsure',
      'failed agents',
      'safe recovery and undoing actions',
      'prompt injection and tool misuse',
      'tests that predict failures in real use',
    ],
  },
  {
    name: 'Efficient AI',
    about:
      'Running a model costs GPU time, electricity and money, and some of that pays for work nobody uses. We want to measure where the waste comes from, fix it where we can, and make models cheaper to serve for people without a large budget.',
    topics: [
      'wasted GPU time',
      'cancelled and duplicate requests',
      'cheaper model serving',
      'batching, caching and scheduling',
      'smaller and quantised models',
      'energy used per request',
    ],
  },
  {
    name: 'Accessible AI',
    about:
      'Many AI tools assume a recent phone, a fast connection and good English. Plenty of people have none of these. We want to find out what works on the phones, languages and networks people already have, and where it breaks.',
    topics: [
      'small offline models',
      'low-cost phones',
      'Indian languages',
      'mixed-language and romanised text',
      'speech, for people who would rather talk than type',
      'weak networks',
    ],
  },
  {
    name: 'AI welfare',
    about:
      'Nobody knows whether an AI system can have experiences or interests of its own, and we do not assume an answer either way. We want to ask what would count as evidence, how to look for it carefully, and which precautions make sense while the question is open.',
    topics: [
      'what would count as evidence',
      'how far to trust what a model says about itself',
      'stable preferences in model behaviour',
      'low-cost precautions',
      'how treating AI badly or well affects people',
    ],
  },
  {
    name: 'AI for social good',
    about:
      'Some problems get little attention because there is no money in solving them. We want to work on them with the people who face them, and to check whether AI helps at all before building anything.',
    topics: [
      'health information',
      'education',
      'farming and weather',
      'public services and forms',
      'tools for disabled people',
      'disaster response',
      'measuring harm as well as benefit',
    ],
  },
] as const;

export const areaNames = [
  'Reliable AI',
  'Efficient AI',
  'Accessible AI',
  'AI welfare',
  'AI for social good',
] as const;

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
