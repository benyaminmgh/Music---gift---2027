# Music Gift 2027

A responsive, QR-friendly music gift website with a built-in HTML audio player.

## Project structure

- `index.html` — app shell and built-in player
- `styles.css` — responsive visual design
- `app.js` — coworker directory, individual pages, and playback controls
- `data/tracks.json` — coworker and track metadata

## Audio delivery

Audio files are hosted in the public Supabase Storage bucket configured in `data/tracks.json`. Audio binaries must not be committed to this repository.

The manifest stores each coworker's stable `slug` and each track's public `audioUrl`. A QR destination can use a stable URL such as:

`https://your-site.example/?person=hamid`

Adding or reordering tracks does not change that person's QR destination.

Only publish audio that the project owner has the right to store and stream.

## Deployment

This is a static website. Deploy the repository with a static hosting provider such as Flat. No build command is required; publish the repository root as the site directory.

After deployment, test the home page, each `?person=<slug>` link, and audio playback on both desktop and mobile.
