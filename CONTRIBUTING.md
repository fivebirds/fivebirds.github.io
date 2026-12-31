# Contributing to Five Birds

Contributors are welcome. There are five ways to take part.

## Reproduce a result

Run a published study again with its code and data, then open a
[Report a reproduction](https://github.com/fivebirds/fivebirds.github.io/issues/new?template=report-a-reproduction.yml)
issue. Report results that do not match, too.

## Review a note

Check the reasoning, numbers and sources. Open an issue that quotes the passage, or send the
correction as a pull request.

## Send code

1. For anything larger than a small fix, open an issue first so the approach can be agreed.
2. Fork the repository and make your change on a branch.
3. Run `npm run build` and fix anything it reports.
4. Open a pull request that says what changed and why.

If your fix belongs in another project, send it to that project first.

## Propose a study

Open a [Propose a study](https://github.com/fivebirds/fivebirds.github.io/issues/new?template=propose-a-study.yml)
issue. Every proposal must complete this sentence:

> If this works, ___ will be able to ___.

The lab runs one main study at a time, so a good proposal may wait before it starts.

## Publish your research

We don't publish finished outside research as it stands. If your work fits one of the lab's research
areas, either co-author with us or propose it as a study.

To co-author:

1. [Open an issue](https://github.com/fivebirds/fivebirds.github.io/issues/new) that says what you
   found and links your code, data or draft.
2. If we take it on, we agree there whether it becomes a note or a study, and who writes what.
3. Open a pull request with the Markdown file. The [README](README.md) explains the steps for
   [a note](README.md#add-a-note) and [a study](README.md#add-a-study). List every author by name:
   `authors` in a note, `contributors` in a study.

If the work is still a question, [propose a study](#propose-a-study) instead.

## Rules for research content

- Never invent results, people, partners, quotes, dates or publications.
- Publish negative results.
- State the limitations.
- List the AI tools you used and what you used them for.
- Link the code and data that support each result.

## Licences

By contributing, you agree to release code under [Apache 2.0](LICENSE), datasets under
[CC0 1.0](LICENSES/CC0-1.0.txt), and notes and studies under [CC BY 4.0](LICENSES/CC-BY-4.0.txt).
