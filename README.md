# Experiments hub

The index page for [iabaldwin.github.io](https://iabaldwin.github.io/): a grid of tiles, one per experiment.

Each experiment lives in its own repository and is published with GitHub Pages, which serves it at `https://iabaldwin.github.io/<repo>/`. This repository only holds the index.

## Experiments

| Experiment | Repository | URL |
| --- | --- | --- |
| Divergence Playground | [divergences](https://github.com/iabaldwin/divergences) | [/divergences/](https://iabaldwin.github.io/divergences/) |

## Add an experiment

1. Create a repository for it and enable Pages (Settings → Pages → Source: GitHub Actions).
2. Build it with its base path set to `/<repo>/`. The workflow in `divergences` does this automatically and can be copied as-is for a Vite app.
3. Add an entry to the `experiments` array in `index.html`:

   ```js
   {
     title: 'My Experiment',
     path: '/my-experiment/',
     tag: 'Math',
     description: 'One or two sentences.',
     image: '/previews/my-experiment.jpg', // optional, 16:9
   }
   ```

4. Push to `master`. The site redeploys in about a minute.

## Local preview

There is no build step. Serve the folder with any static server:

```bash
python3 -m http.server 8000
```

## Layout

```text
index.html                  the hub page and the experiments list
previews/                   tile images
404.html                    sends unknown paths back to the hub
.github/workflows/pages.yml publishes the repository root to Pages
```
