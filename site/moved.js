// Herotactics is called Factionfall now and has another address. A browser keeps what it has stored for each address on its
// own, so the army goes along in the link. The other end is src/platform/moved.ts in factionfall/factionfall.github.io.
"use strict";
const NEW = "https://factionfall.github.io/";
const PREFIX = "herotactics-";

const TEXTS = {
  en: {
    title: "Herotactics is now Factionfall",
    text: "Same game, new name, new address. Your army and everything you have unlocked come along.",
    go: "Go on with my army",
    plain: "Go there without it",
    home: "Is the game on your home screen? Then add it again from the new address and remove the old one.",
  },
  de: {
    title: "Herotactics heißt jetzt Factionfall",
    text: "Dasselbe Spiel, neuer Name, neue Adresse. Deine Armee und alles Freigeschaltete kommen mit.",
    go: "Mit meiner Armee weiter",
    plain: "Ohne Spielstand hingehen",
    home: "Liegt das Spiel auf deinem Startbildschirm? Dann füge es von der neuen Adresse aus neu hinzu und entferne das alte.",
  },
};

function stored() {
  const found = {};
  try {
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (key.startsWith(PREFIX)) found[key.slice(PREFIX.length)] = localStorage.getItem(key);
    }
  } catch {
    // No storage, so nothing to take along
  }
  return found;
}

const settings = stored();
// Links to a battle or a riddle go on to the same place
const plain = NEW + location.hash;
if (Object.keys(settings).length === 0) location.replace(plain);
else {
  const german = (settings.language ?? navigator.language).startsWith("de");
  const texts = german ? TEXTS.de : TEXTS.en;
  document.documentElement.lang = german ? "de" : "en";
  document.title = texts.title;
  document.querySelector("h1").textContent = texts.title;
  for (const id of ["text", "go", "plain", "home"]) document.getElementById(id).textContent = texts[id];
  document.getElementById("plain").href = plain;
  document.getElementById("go").href =
    `${NEW}#${new URLSearchParams({ moved: JSON.stringify(settings), to: location.hash })}`;
  document.querySelector("main").hidden = false;
}

// Replaces the worker of the old game, which would answer with the old game for ever
navigator.serviceWorker?.register("./sw.js").catch(() => {});
