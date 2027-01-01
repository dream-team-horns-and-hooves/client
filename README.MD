# ClipCraft Client

An early interface prototype for ClipCraft, a browser video editor. It is built with Preact, Preact Signals and Vite.

> This is a prototype: it shows the layout but does not process video. The finished editor is in [template-project](https://github.com/dream-team-horns-and-hooves/template-project), and the video engine is in [core](https://github.com/dream-team-horns-and-hooves/core).

## What is here

- The editor layout: resources, preview area, timeline placeholder and filters panel
- A resource list where you can import, select, copy and delete files
- Reusable components: button, checkbox, file picker, list and modal
- Shared state built on Preact Signals

## Getting started

You need Node.js 18. The project depends on `@dream-team-horns-and-hooves/core` from GitHub Packages, which requires a [personal access token](https://github.com/settings/tokens) with the `read:packages` scope. Add it to the `.npmrc` file in your home directory, not to the one in this repository:

```
//npm.pkg.github.com/:_authToken=YOUR_TOKEN
```

Then run:

```bash
npm install
npm run dev
```

`npm run build` puts the production build into `docs/`.

## Structure

| Folder | What is inside |
|---|---|
| `src/widgets` | Resources, Scene and Filters panels |
| `src/components` | Reusable interface components |
| `src/store` | Shared state and file handlers |
| `src/layouts`, `src/pages` | Page layout |

## Team

[SergeyKrasnolobov](https://github.com/SergeyKrasnolobov), [CptMerkury](https://github.com/CptMerkury), [BehemothOz](https://github.com/BehemothOz), [Misinin](https://github.com/Misinin)
