
const categories = [
  "AI & Automation",
  "Website & Hosting",
  "Marketing & Sales",
  "Freelancing",
  "Finance",
  "E-commerce",
  "Productivity",
  "Design"
];

const sites = [
  {name:"ChatGPT",url:"https://chatgpt.com/",category:"AI & Automation",desc:"AI assistant for business research, writing, planning and daily operations.",icon:"✳",featured:true},
  {name:"Claude",url:"https://claude.ai/",category:"AI & Automation",desc:"AI assistant for analysis, writing, coding and business workflows.",icon:"✦",featured:true},
  {name:"Gemini",url:"https://gemini.google.com/",category:"AI & Automation",desc:"Google AI assistant for research, ideas and productivity.",icon:"✧"},
  {name:"Perplexity",url:"https://www.perplexity.ai/",category:"AI & Automation",desc:"Research engine that provides answers with cited sources.",icon:"P"},
  {name:"Zapier",url:"https://zapier.com/",category:"AI & Automation",desc:"Automate repetitive tasks by connecting different apps.",icon:"Z"},
  {name:"Make",url:"https://www.make.com/",category:"AI & Automation",desc:"Build visual workflows and automate business processes.",icon:"M"},

  {name:"WordPress",url:"https://wordpress.org/",category:"Website & Hosting",desc:"Create websites, blogs and online business platforms.",icon:"W",featured:true},
  {name:"Wix",url:"https://www.wix.com/",category:"Website & Hosting",desc:"Build professional websites using a visual website builder.",icon:"W"},
  {name:"Hostinger",url:"https://www.hostinger.com/",category:"Website & Hosting",desc:"Web hosting and tools for launching websites.",icon:"H"},
  {name:"Shopify",url:"https://www.shopify.com/",category:"Website & Hosting",desc:"Create and manage an online store.",icon:"S"},

  {name:"Mailchimp",url:"https://mailchimp.com/",category:"Marketing & Sales",desc:"Email marketing and customer campaign management.",icon:"M"},
  {name:"HubSpot",url:"https://www.hubspot.com/",category:"Marketing & Sales",desc:"CRM, marketing, sales and customer service tools.",icon:"H",featured:true},
  {name:"Buffer",url:"https://buffer.com/",category:"Marketing & Sales",desc:"Plan and schedule social media content.",icon:"B"},
  {name:"Google Analytics",url:"https://analytics.google.com/",category:"Marketing & Sales",desc:"Understand website traffic and visitor behaviour.",icon:"G"},

  {name:"Upwork",url:"https://www.upwork.com/",category:"Freelancing",desc:"Find freelance projects and connect with clients.",icon:"U",featured:true},
  {name:"Fiverr",url:"https://www.fiverr.com/",category:"Freelancing",desc:"Offer digital services and find freelance professionals.",icon:"F"},
  {name:"Freelancer",url:"https://www.freelancer.com/",category:"Freelancing",desc:"Discover freelance projects across industries.",icon:"F"},

  {name:"Wise",url:"https://wise.com/",category:"Finance",desc:"International payments and multi-currency financial services.",icon:"W"},
  {name:"Zoho Books",url:"https://www.zoho.com/books/",category:"Finance",desc:"Accounting and financial management for businesses.",icon:"Z"},
  {name:"QuickBooks",url:"https://quickbooks.intuit.com/",category:"Finance",desc:"Accounting, invoicing and business bookkeeping.",icon:"Q"},

  {name:"WooCommerce",url:"https://woocommerce.com/",category:"E-commerce",desc:"Build and manage an online store with WordPress.",icon:"W"},
  {name:"Etsy",url:"https://www.etsy.com/",category:"E-commerce",desc:"Sell handmade, vintage and creative products.",icon:"E"},

  {name:"Notion",url:"https://www.notion.com/",category:"Productivity",desc:"Manage projects, documents, notes and team knowledge.",icon:"N",featured:true},
  {name:"Trello",url:"https://trello.com/",category:"Productivity",desc:"Organise business projects with visual task boards.",icon:"T"},
  {name:"Slack",url:"https://slack.com/",category:"Productivity",desc:"Team communication and workplace collaboration.",icon:"S"},

  {name:"Canva",url:"https://www.canva.com/",category:"Design",desc:"Create business graphics, presentations and marketing designs.",icon:"C",featured:true},
  {name:"Figma",url:"https://www.figma.com/",category:"Design",desc:"Design websites, interfaces and interactive prototypes.",icon:"F"}
];

const grid = document.getElementById("siteGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("categoryFilters");
const sortSelect = document.getElementById("sortSelect");
const resultsText = document.getElementById("resultsText");
const emptyState = document.getElementById("emptyState");
const quickTags = document.getElementById("quickTags");

let activeCategory = "All";

function setupFilters() {
  filters.innerHTML = [
    `<button class="filter active" data-category="All">All tools</button>`,
    ...categories.map(category =>
      `<button class="filter" data-category="${category}">${category}</button>`
    )
  ].join("");

  quickTags.innerHTML =
    `<span>Popular:</span>` +
    categories.slice(0, 3).map(category =>
      `<button data-quick="${category}">${category}</button>`
    ).join("");

  document.querySelector(".hero h1").innerHTML =
    'Discover tools to<br><span>build your business</span>.';

  document.querySelector(".hero-copy").textContent =
    "Explore powerful tools to start, manage and grow your business.";

  document.querySelector(".directory-section h2").textContent =
    "Explore business tools";

  document.querySelector(".eyebrow").textContent =
    "YOUR BUSINESS TOOLKIT";
}

function render() {
  const term = searchInput.value.trim().toLowerCase();

  let list = sites.filter(site => {
    const categoryMatch =
      activeCategory === "All" || site.category === activeCategory;

    const searchMatch =
      !term || [site.name, site.category, site.desc]
        .join(" ").toLowerCase().includes(term);

    return categoryMatch && searchMatch;
  });

  if (sortSelect.value === "az") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    list.sort((a, b) =>
      Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
      a.name.localeCompare(b.name)
    );
  }

  grid.innerHTML = list.map(site => `
    <article class="site-card">
      <div class="card-top">
        <div class="site-icon" aria-hidden="true">${escapeHtml(site.icon)}</div>
        <span class="site-category">${escapeHtml(site.category)}</span>
      </div>
      <h3>${escapeHtml(site.name)}</h3>
      <p>${escapeHtml(site.desc)}</p>
      <div class="card-bottom">
        <a class="visit-link" href="${site.url}" target="_blank"
          rel="noopener noreferrer">
          Visit website <span>↗</span>
        </a>
        <span class="tagline">${site.featured ? "EDITOR'S PICK" : "EXPLORE"}</span>
      </div>
    </article>
  `).join("");

  resultsText.textContent =
    `Showing ${list.length} of ${sites.length} business tools`;

  emptyState.hidden = list.length !== 0;
  grid.hidden = list.length === 0;
  document.getElementById("siteCount").textContent = sites.length;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char =>
    ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char])
  );
}

function reset() {
  activeCategory = "All";
  searchInput.value = "";
  sortSelect.value = "featured";

  filters.querySelectorAll(".filter").forEach(button =>
    button.classList.toggle("active", button.dataset.category === "All")
  );

  render();
}

searchInput.addEventListener("input", render);
sortSelect.addEventListener("change", render);

filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;

  filters.querySelectorAll(".filter").forEach(item =>
    item.classList.toggle("active", item === button)
  );

  render();
});

quickTags.addEventListener("click", event => {
  const button = event.target.closest("button[data-quick]");
  if (!button) return;

  activeCategory = button.dataset.quick;
  searchInput.value = "";

  filters.querySelectorAll(".filter").forEach(item =>
    item.classList.toggle("active", item.dataset.category === activeCategory)
  );

  render();
  document.getElementById("explore").scrollIntoView({behavior:"smooth"});
});

document.getElementById("clearFilters").addEventListener("click", reset);
document.getElementById("resetSearch").addEventListener("click", reset);

document.addEventListener("keydown", event => {
  if (event.key === "/" &&
      !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

setupFilters();
render();
