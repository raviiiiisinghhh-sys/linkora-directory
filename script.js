const sites = [
  {name:"ChatGPT",url:"https://chatgpt.com/",category:"AI",desc:"An AI assistant for writing, learning, brainstorming and problem-solving.",icon:"✳",featured:true},
  {name:"Google",url:"https://www.google.com/",category:"AI",desc:"Search the web and discover information from across the internet.",icon:"G",featured:true},
  {name:"Perplexity",url:"https://www.perplexity.ai/",category:"AI",desc:"AI-powered answer engine that helps you research with cited sources.",icon:"P",featured:true},
  {name:"Claude",url:"https://claude.ai/",category:"AI",desc:"An AI assistant for analysis, writing, coding and thoughtful work.",icon:"✦"},
  {name:"Gemini",url:"https://gemini.google.com/",category:"AI",desc:"Google's AI assistant for ideas, research and everyday tasks.",icon:"✧"},
  {name:"Hugging Face",url:"https://huggingface.co/",category:"AI",desc:"Explore machine-learning models, datasets and community-built AI tools.",icon:"🤗"},
  {name:"Khan Academy",url:"https://www.khanacademy.org/",category:"Learning",desc:"Free lessons and practice across maths, science and more.",icon:"K",featured:true},
  {name:"Coursera",url:"https://www.coursera.org/",category:"Learning",desc:"Online courses and professional certificates from universities and companies.",icon:"C"},
  {name:"edX",url:"https://www.edx.org/",category:"Learning",desc:"University-level online courses across a wide range of subjects.",icon:"e"},
  {name:"MIT OpenCourseWare",url:"https://ocw.mit.edu/",category:"Learning",desc:"Free teaching materials from thousands of MIT courses.",icon:"M"},
  {name:"Duolingo",url:"https://www.duolingo.com/",category:"Learning",desc:"Build language skills with short, game-like lessons.",icon:"D"},
  {name:"Wikipedia",url:"https://www.wikipedia.org/",category:"Learning",desc:"A free, collaboratively edited encyclopedia.",icon:"W"},
  {name:"Notion",url:"https://www.notion.com/",category:"Productivity",desc:"Organize notes, projects, documents and team knowledge.",icon:"N",featured:true},
  {name:"Trello",url:"https://trello.com/",category:"Productivity",desc:"Manage tasks and projects with flexible visual boards.",icon:"T"},
  {name:"Google Drive",url:"https://drive.google.com/",category:"Productivity",desc:"Store, share and collaborate on files in the cloud.",icon:"D"},
  {name:"Todoist",url:"https://todoist.com/",category:"Productivity",desc:"Capture tasks and keep your personal or work plans on track.",icon:"✓"},
  {name:"Canva",url:"https://www.canva.com/",category:"Design",desc:"Create presentations, graphics, posters and social content.",icon:"C",featured:true},
  {name:"Figma",url:"https://www.figma.com/",category:"Design",desc:"Collaborate on interface design, prototypes and visual projects.",icon:"F"},
  {name:"Behance",url:"https://www.behance.net/",category:"Design",desc:"Discover creative portfolios and design inspiration.",icon:"B"},
  {name:"YouTube",url:"https://www.youtube.com/",category:"Entertainment",desc:"Watch, learn and share videos from creators around the world.",icon:"▶",featured:true},
  {name:"Spotify",url:"https://open.spotify.com/",category:"Entertainment",desc:"Listen to music, podcasts and audio from around the world.",icon:"♫"},
  {name:"Amazon",url:"https://www.amazon.com/",category:"Shopping",desc:"Explore a broad online marketplace for products and everyday needs.",icon:"a"},
  {name:"eBay",url:"https://www.ebay.com/",category:"Shopping",desc:"Shop new, used and collectible items from sellers worldwide.",icon:"e"},
  {name:"Wise",url:"https://wise.com/",category:"Finance",desc:"Explore international money transfers and multi-currency accounts.",icon:"W"},
  {name:"Investopedia",url:"https://www.investopedia.com/",category:"Finance",desc:"Learn about investing, markets and personal finance concepts.",icon:"I"},
  {name:"Skyscanner",url:"https://www.skyscanner.com/",category:"Travel",desc:"Compare flights, hotels and car rentals for trip planning.",icon:"S"},
  {name:"Booking.com",url:"https://www.booking.com/",category:"Travel",desc:"Search accommodation options around the world.",icon:"B"}
];

const grid = document.getElementById("siteGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("categoryFilters");
const sortSelect = document.getElementById("sortSelect");
const resultsText = document.getElementById("resultsText");
const emptyState = document.getElementById("emptyState");
let activeCategory = "All";

function render() {
  const term = searchInput.value.trim().toLowerCase();
  let list = sites.filter(site => {
    const categoryMatch = activeCategory === "All" || site.category === activeCategory;
    const searchMatch = !term || [site.name, site.category, site.desc].join(" ").toLowerCase().includes(term);
    return categoryMatch && searchMatch;
  });
  if (sortSelect.value === "az") list.sort((a,b) => a.name.localeCompare(b.name));
  else list.sort((a,b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.name.localeCompare(b.name));

  grid.innerHTML = list.map(site => `
    <article class="site-card">
      <div class="card-top">
        <div class="site-icon" aria-hidden="true">${escapeHtml(site.icon)}</div>
        <span class="site-category">${escapeHtml(site.category)}</span>
      </div>
      <h3>${escapeHtml(site.name)}</h3>
      <p>${escapeHtml(site.desc)}</p>
      <div class="card-bottom">
        <a class="visit-link" href="${site.url}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${escapeHtml(site.name)}">Visit website <span>↗</span></a>
        <span class="tagline">${site.featured ? "EDITOR'S PICK" : "EXPLORE"}</span>
      </div>
    </article>`).join("");

  resultsText.textContent = `Showing ${list.length} of ${sites.length} websites`;
  emptyState.hidden = list.length !== 0;
  grid.hidden = list.length === 0;
  document.getElementById("siteCount").textContent = sites.length;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
searchInput.addEventListener("input", render);
sortSelect.addEventListener("change", render);
filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  filters.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
  render();
});
document.getElementById("clearFilters").addEventListener("click", reset);
document.getElementById("resetSearch").addEventListener("click", reset);
function reset() {
  activeCategory = "All";
  searchInput.value = "";
  sortSelect.value = "featured";
  filters.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item.dataset.category === "All"));
  render();
}
document.getElementById("quickTags").addEventListener("click", event => {
  const button = event.target.closest("button[data-quick]");
  if (!button) return;
  activeCategory = button.dataset.quick;
  searchInput.value = "";
  filters.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item.dataset.category === activeCategory));
  render();
  document.getElementById("explore").scrollIntoView({behavior:"smooth"});
});
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault(); searchInput.focus();
  }
});
document.getElementById("year").textContent = new Date().getFullYear();
render();
