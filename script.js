const photoStyle = document.createElement("style");
photoStyle.textContent = `
.character {
  padding: 0;
  overflow: hidden;
  transition: transform .25s, box-shadow .25s;
}
.character:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px #ed1d2444;
}
.character h2, .character p {
  margin: 16px;
}
.character .symbol {
  padding: 0;
  height: 280px;
  overflow: hidden;
  display: grid;
  place-items: center;
  border-radius: 0;
}
.character .symbol img {
  width: 100%;
  height: 280px;
  object-fit: cover;
  border-radius: 0;
}
`;
document.head.appendChild(photoStyle);

const photoCache = new Map();

async function improveCards() {
  document.querySelectorAll(".character").forEach(async card => {
    const name = card.querySelector("h2")?.textContent;
    const character = data.find(c => c[0] === name);
    const symbol = card.querySelector(".symbol");

    if (!character || !symbol || symbol.dataset.loaded) return;
    symbol.dataset.loaded = "true";

    try {
      const actor = character[3];
      let photo = photoCache.get(actor);

      if (!photo) {
        const url = "https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=thumbnail&pithumbsize=600&redirects=1&format=json&origin=*&titles=" + encodeURIComponent(actor);
        const response = await fetch(url);
        const result = await response.json();
        photo = Object.values(result.query.pages)[0].thumbnail?.source;
        if (photo) photoCache.set(actor, photo);
      }

      if (photo) {
        const img = document.createElement("img");
        img.src = photo;
        img.alt = actor;
        img.onload = () => symbol.replaceChildren(img);
      }
    } catch (error) {
      console.log("Foto no disponible");
    }
  });
}

new MutationObserver(improveCards).observe(
  document.getElementById("catalog"),
  { childList: true }
);

improveCards();