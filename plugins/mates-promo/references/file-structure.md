# The file

Every audit file starts as a duplicate of the MATES standard template. Nothing static is ever rebuilt.

## The template

**`Mates - Standard Email Presentations`**
`https://www.figma.com/design/PIbHg2F1KB9stkcsQyIz8J/Mates---Standard-Email-Presentations`
File key `PIbHg2F1KB9stkcsQyIz8J`

Six pages:

| Page | Page id | Contents | In the client file |
|---|---|---|---|
| About MATES Email Team | `2433:176` | 11 slides | Keep as is. Never edit. |
| Email Opportunity Audit | `2640:1112` | 17 pitch slides, laid out and styled, copy to be replaced | Rename to `<Brand> Presentation`, fill in |
| Proposed Design Team | `2447:85` | 5 slides | Keep as is. Never edit. |
| Onboarding | `2227:698` | | Delete |
| Email Types | `2277:812` | | Delete |
| 🎨 Icons | `124:530` | Icon components | Delete last, after any icons are used |

If the static pages need changing, change them in the template, not in a client file and not in this plugin.

## Building a client file

1. Ask the user to duplicate the template and rename it `<Brand>-Audit`. They paste back the new URL. Take the file key from the path segment after `/design/`.
2. Delete Onboarding and Email Types. Leave 🎨 Icons until the build is finished, then delete it.
3. Rename `Email Opportunity Audit` to `<Brand> Presentation`.
4. Create three pages: `Full Audit`, `Competitors`, `<Brand>s Email Archive`.
5. Order the pages: About MATES Email Team, Proposed Design Team, `<Brand>` Presentation, Full Audit, Competitors, `<Brand>s Email Archive`.

This is exactly the shape of the fourfive file, which is the reference build.

## The pitch page is a template, not a blank

`Email Opportunity Audit` arrives already designed: 17 slides at 1920 x 1080, chrome, type and layout all in place. The job is to replace the copy, not to build slides. Fill text nodes in place and keep the existing frames, positions and styles.

Two slides need a decision rather than a rewrite:

- **16 In good company** is client references. Delete it unless there are real named references cleared for use. It was deleted on the fourfive build. Never populate it with invented testimonials.
- **10 The full audit is yours** takes the looping audit reel in its lower right, which only exists once the Full Audit page is built.

## Build order and why

1. **Competitors first.** The creative teardown feeds three audit slides and one pitch slide. Doing it last means rewriting them.
2. **Email archive and data pull in parallel.** The archive is a long Chrome and Playwright job that runs in the background. Start it, then do the data pull while it renders.
3. **Full Audit** once the analysis file is written and the archive exists. Audit slide 19 crops real emails straight off the archive page.
4. **Presentation** last, filled from the finished audit.

## Naming

- Brand name lowercase if the brand styles it that way. `fourfive`, not `FourFive`.
- The archive page uses the possessive without an apostrophe: `fourfives Email Archive`.
- Slide frames zero padded: `01 Cover`, `02 Method`.
- The flattened audit reel component set is called `Audit reel` and parks off canvas on the Presentation page at x -9000.

## Listing pages

`get_metadata` with no `nodeId` returns only the first page, which is misleading. To see every page, run a read only `use_figma`:

```js
return figma.root.children.map(p => ({ id: p.id, name: p.name }))
```
