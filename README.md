# Hi-Nav project page

Official project page for **Hi-Nav: Hierarchical Framework for Continuous Vision-Language Navigation via Map Guidance and Waypoint Reasoning** (ECCV 2026).

Content, author affiliations, abstract, and eight figure captions follow the final ECCV LaTeX manuscript. The repository name and public URL remain unchanged: https://hiway-page.github.io/.

## Local preview

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. GitHub Pages serves the root `index.html`; no build step or JavaScript dependencies are required.

## Media

- `static/images/`: final manuscript figures as high-quality WebP, plus the favicon.
- `static/videos/`: full-length robot and Gazebo demonstrations, H.264/AAC MP4, at most 1280 × 720 and 24 fps.
- `static/animations/`: all original GIF demonstrations converted to full-length H.264 MP4, at most 960 pixels wide and 12 fps; original timing is retained.
- `static/posters/`: small JPEG covers for videos and converted animations.

Videos use `preload="none"`. Sources are attached only when a video enters the viewport, and playback pauses when it leaves the viewport or the tab becomes hidden. Reduced-motion preferences disable automatic playback. Native controls remain available for manual playback. Figures use native lazy loading and explicit dimensions.

To encode new media, use FFmpeg with H.264, CRF 24, `yuv420p`, and `-movflags +faststart`. Preserve audio for robot videos and preserve full duration; never crop or trim experimental sequences. Use WebP quality 92 and a maximum width of 1800 pixels for paper figures.

## Attribution

Based on the [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template) and [Nerfies](https://nerfies.github.io/). Website content is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
