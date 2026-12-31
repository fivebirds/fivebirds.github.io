import { execSync } from 'node:child_process';

export const github = 'https://github.com/fivebirds';
export const repo = `${github}/fivebirds.github.io`;
export const newIssue = (template: string) => `${repo}/issues/new?template=${template}`;

/** Date on the report cover: the day of the last commit, or today outside git. */
export const siteDate = (() => {
  try {
    const date = execSync('git log -1 --format=%cs', { stdio: ['ignore', 'pipe', 'ignore'] });
    return date.toString().trim() || new Date().toISOString().slice(0, 10);
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
})();
