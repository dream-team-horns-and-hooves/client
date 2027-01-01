# ClipCraft Client

The interface of ClipCraft, a browser video editor. It is built with Preact, Preact Signals and Vite.

> The finished editor is [template-project](https://github.com/dream-team-horns-and-hooves/template-project). It includes this repository and the video engine from [core](https://github.com/dream-team-horns-and-hooves/core) as Git submodules.

## What is here

- Resources: import and select video files
- Preview area with playback and export controls
- Timeline where you can seek, hide clips and place images over them
- Filters panel
- Reusable components: button, checkbox, file picker, image, list, modal, play button and timeline

## Getting started

You need Node.js 18 or newer and a browser with WebCodecs support, such as Chrome or Edge. The interface uses the source code of `core`, so clone both repositories into the same folder:

```bash
git clone https://github.com/dream-team-horns-and-hooves/core.git
git clone https://github.com/dream-team-horns-and-hooves/client.git
npm install --prefix core
cd client
npm install
npm run dev
```

`npm run build` puts the production build into `docs/`.

## Structure

| Folder | What is inside |
|---|---|
| `src/widgets` | Resources, Scene and Filters panels |
| `src/components` | Reusable interface components |
| `src/store` | Shared state and the connection to the engine |
| `src/utils` | File import and timeline helpers |
| `src/layouts`, `src/pages` | Page layout |

## Team

[SergeyKrasnolobov](https://github.com/SergeyKrasnolobov), [CptMerkury](https://github.com/CptMerkury), [BehemothOz](https://github.com/BehemothOz), [Misinin](https://github.com/Misinin)
