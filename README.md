# Music Gift 2027

A responsive, QR-friendly music gift website with a built-in HTML audio player.

## Project structure

- `index.html` — app shell and built-in player
- `styles.css` — responsive dark visual design
- `app.js` — coworker directory, individual pages, and playback controls
- `data/tracks.json` — coworker and track metadata (no audio files)

## Audio delivery

Audio binaries must **not** be committed to this repository. The intended storage provider is Cloudflare R2, with audio delivered over HTTPS from a public custom domain. Configure the bucket/domain and then set `storage.baseUrl` and each track's `audioUrl` in the data manifest.

Only add audio that the project owner has the right to store and stream. Confirm the relevant music rights before publishing.

## Track data shape

```json
{
  "slug": "example-person",
  "name": "Example Person",
  "tracks": [
    {
      "title": "Song title",
      "artist": "Artist name",
      "audioUrl": "https://music.example.com/example-person/song.mp3"
    }
  ]
}
```

Each person's QR destination can be a stable URL such as:

`https://your-domain.example/?person=example-person`

Adding tracks to that person's data does not change the QR URL.

## Deployment

The site is a static website. Deploy the repository as a Cloudflare Pages project (or a static-assets Worker configuration). Do not use the default Worker deploy settings without configuring the static asset binding/build setup.
