const recommendations = {
  beach: [
    {
      name: "Bora Bora, French Polynesia",
      description: "A tropical escape known for turquoise lagoons, white-sand beaches and overwater views.",
      image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85"
    },
    {
      name: "Anse Source d'Argent, Seychelles",
      description: "A picturesque beach with pale sand, clear water and dramatic granite boulders.",
      image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=85"
    }
  ],
  temple: [
  {
    name: "Angkor Wat, Cambodia",
    description: "A famous ancient temple complex known for its beautiful stone architecture.",
    image: "https://images.unsplash.com/photo-1665386949480-75643c2de56f?auto=format&fit=crop&w=1000&q=85"
  },
  {
    name: "Angkor Wat Temple, Cambodia",
    description: "Explore the impressive towers and historic architecture of this temple.",
    image: "https://images.unsplash.com/photo-1742907057523-b82ed6c0142d?auto=format&fit=crop&w=1000&q=85"
  }
],
  country: [
    {
      name: "Japan",
      description: "Discover a blend of lively cities, peaceful gardens, mountain scenery and rich traditions.",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=85"
    },
    {
      name: "Italy",
      description: "Explore historic towns, coastal landscapes, art, architecture and regional cuisine.",
      image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=85"
    }
  ]
};

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const clearButton = document.getElementById("clearButton");
const resultsGrid = document.getElementById("resultsGrid");
const resultMessage = document.getElementById("resultMessage");

function showRecommendations(term) {
  const query = term.toLowerCase().trim();
  let category = "";

  if (query.includes("beach")) category = "beach";
  else if (query.includes("temple")) category = "temple";
  else if (query.includes("country") || query.includes("countries")) category = "country";

  resultsGrid.innerHTML = "";

  if (!category) {
    resultMessage.textContent = "Try searching for beach, temple or country.";
    return;
  }

  recommendations[category].forEach((place) => {
    const card = document.createElement("article");
    card.className = "destination-card";
    card.innerHTML = `
      <img src="${place.image}" alt="${place.name}" loading="lazy">
      <div class="destination-info">
        <h3>${place.name}</h3>
        <p>${place.description}</p>
      </div>
    `;
    resultsGrid.appendChild(card);
  });

  resultMessage.textContent = `Showing ${recommendations[category].length} ${category} recommendations.`;
  document.getElementById("recommendations").scrollIntoView({ behavior: "smooth" });
}

searchForm.addEventListener("submit", function(event) {
  event.preventDefault();
  showRecommendations(searchInput.value);
});

clearButton.addEventListener("click", function() {
  searchInput.value = "";
  resultsGrid.innerHTML = "";
  resultMessage.textContent = "Search cleared. Try beach, temple or country.";
  searchInput.focus();
});
