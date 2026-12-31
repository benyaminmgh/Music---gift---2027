# Music Gift 2027

A responsive, QR-friendly music gift website with a built-in HTML audio player.

## Project structure

- `index.html` — app shell, MG27 cover, and built-in player
- `styles.css` — responsive visual design
- `app.js` — coworker directory, individual pages, and playback controls
- `data/tracks.json` — coworker and track metadata
- `check-links.html` — browser-based link checker
- `prepare-deploy.ps1` — creates a clean Flat deployment folder on Windows

## Audio and cover delivery

Audio files and the homepage cover are hosted in the public Supabase Storage bucket configured in `data/tracks.json` and `index.html`. Audio binaries and cover images are not stored in this repository.

The homepage cover is loaded from:

`https://elbtzqqawsxlrrgbkdyf.supabase.co/storage/v1/object/public/mg27-music/site-assets/mg27-cover.jpg`

The manifest stores each coworker's stable `slug` and each track's public `audioUrl`. A QR destination can use a stable URL such as:

`https://mg27-musicgift-2027.onflat.page/?person=hamid`

Adding or reordering tracks does not change that person's QR destination. The named Flat address above is a proposed address; availability must be confirmed when publishing.

Only publish audio that the project owner has the right to store and stream.

## Deploy to Flat (Windows)

Requirements: Git and Node.js 20 or newer.

1. Clone the repository and enter its folder:

```powershell
git clone https://github.com/benyaminmgh/Music---gift---2027.git
cd Music---gift---2027
```

2. Sign in to Flat. Replace the email with the address used for your Flat account:

```powershell
npx -y @getflat/cli login you@example.com
```

Complete the browser sign-in and paste the one-time code into the terminal.

3. Prepare a clean website folder (this excludes `.git` and other repository files):

```powershell
powershell -ExecutionPolicy Bypass -File .\prepare-deploy.ps1
```

4. Publish using a reusable named address:

```powershell
npx -y @getflat/cli deploy .\dist --domain mg27-musicgift-2027.onflat.page
```

The proposed name must be available. If Flat reports that it is taken, choose another available name with at least six characters and use that exact same name for all future updates so the QR destination stays stable. Signed-in publishing keeps the deployment under the Flat account.

## After deployment

- Open the homepage and verify the cover appears.
- Open `?person=hamid` and test a song.
- Open `/check-links.html` to run the link checker.
- Test on desktop and mobile.

The current manifest contains 41 tracks. Four entries still have empty `audioUrl` values and will need their exact Storage paths before those tracks can play.
