/* Music Gift 2027
   Audio files will be served from the project's authorized object storage.
   Keep the directory data-only: no audio binaries belong in this repository. */
const DATA_URL = "./data/tracks.json";
const audio = document.querySelector("#audio");
const homeView = document.querySelector("#home-view");
const personView = document.querySelector("#person-view");
const peopleGrid = document.querySelector("#people-grid");
const emptyState = document.querySelector("#empty-state");
const playerTitle = document.querySelector("#player-title");
const playerArtist = document.querySelector("#player-artist");
const playButton = document.querySelector("#play-button");
const seekBar = document.querySelector("#seek-bar");
const currentTime = document.querySelector("#current-time");
const duration = document.querySelector("#duration");

let people = [];
let activePerson = null;
let activeTrackIndex = -1;

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
};

function renderPeople() {
  peopleGrid.replaceChildren();
  emptyState.hidden = people.length > 0;
  document.querySelector("#people-count").textContent = people.length ? `${people.length} SOUNDTRACKS` : "COMING SOON";
  people.forEach((person) => {
    const button = document.createElement("button");
    button.className = "person-card";
    button.type = "button";
    const name = document.createElement("strong");
    name.textContent = person.name;
    const count = document.createElement("span");
    count.textContent = `${person.tracks.length} songs`;
    button.append(name, count);
    button.addEventListener("click", () => openPerson(person.slug));
    peopleGrid.append(button);
  });
}

function openPerson(slug) {
  const person = people.find((item) => item.slug === slug);
  if (!person) return;
  activePerson = person;
  homeView.hidden = true;
  personView.hidden = false;
  document.querySelector("#person-name").textContent = person.name;
  document.querySelector("#person-avatar").textContent = person.name.trim().charAt(0).toUpperCase();
  document.querySelector("#song-count").textContent = `${person.tracks.length} songs in this collection`;
  const list = document.querySelector("#track-list");
  list.replaceChildren();
  person.tracks.forEach((track, index) => {
    const row = document.createElement("div");
    row.className = "track-row";
    const number = document.createElement("span");
    number.className = "track-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const info = document.createElement("div");
    info.className = "track-info";
    const title = document.createElement("strong");
    title.textContent = track.title;
    const artist = document.createElement("span");
    artist.textContent = track.artist;
    info.append(title, artist);
    const button = document.createElement("button");
    button.className = "track-play";
    button.type = "button";
    button.setAttribute("aria-label", `Play ${track.title}`);
    button.textContent = "▶";
    button.addEventListener("click", () => playTrack(index));
    row.append(number, info, button);
    list.append(row);
  });
  history.replaceState(null, "", `?person=${encodeURIComponent(person.slug)}`);
}

function closePerson() {
  activePerson = null;
  personView.hidden = true;
  homeView.hidden = false;
  history.replaceState(null, "", location.pathname);
}

function playTrack(index) {
  if (!activePerson || !activePerson.tracks[index]) return;
  const track = activePerson.tracks[index];
  if (!track.audioUrl) {
    playerTitle.textContent = track.title;
    playerArtist.textContent = "Audio file not connected yet";
    return;
  }
  activeTrackIndex = index;
  audio.src = track.audioUrl;
  playerTitle.textContent = track.title;
  playerArtist.textContent = track.artist;
  playButton.disabled = false;
  audio.play().then(() => { playButton.textContent = "Ⅱ"; }).catch(() => {
    playerArtist.textContent = "Playback couldn't start. Tap play to try again.";
    playButton.textContent = "▶";
  });
}

function playAdjacent(direction) {
  if (!activePerson || !activePerson.tracks.length) return;
  const next = (activeTrackIndex + direction + activePerson.tracks.length) % activePerson.tracks.length;
  playTrack(next);
}

document.querySelector("#back-button").addEventListener("click", closePerson);
playButton.addEventListener("click", () => {
  if (!audio.src) return;
  if (audio.paused) audio.play().then(() => { playButton.textContent = "Ⅱ"; }).catch(() => {});
  else { audio.pause(); playButton.textContent = "▶"; }
});
document.querySelector("#previous-button").addEventListener("click", () => playAdjacent(-1));
document.querySelector("#next-button").addEventListener("click", () => playAdjacent(1));
audio.addEventListener("play", () => { playButton.textContent = "Ⅱ"; });
audio.addEventListener("pause", () => { playButton.textContent = "▶"; });
audio.addEventListener("loadedmetadata", () => {
  duration.textContent = formatTime(audio.duration);
  seekBar.disabled = false;
});
audio.addEventListener("timeupdate", () => {
  currentTime.textContent = formatTime(audio.currentTime);
  if (Number.isFinite(audio.duration) && audio.duration > 0) seekBar.value = String((audio.currentTime / audio.duration) * 100);
});
audio.addEventListener("ended", () => playAdjacent(1));
seekBar.addEventListener("input", () => {
  if (Number.isFinite(audio.duration)) audio.currentTime = (Number(seekBar.value) / 100) * audio.duration;
});

async function init() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error("Could not load music directory");
    const data = await response.json();
    people = Array.isArray(data.people) ? data.people : [];
    renderPeople();
    const requestedSlug = new URLSearchParams(location.search).get("person");
    if (requestedSlug) openPerson(requestedSlug);
  } catch (error) {
    console.error(error);
    emptyState.querySelector("h3").textContent = "We're tuning things up";
    emptyState.querySelector("p").textContent = "The music collection will be available soon.";
  }
}
init();
