/* ============================================================
   Ember & Olive — Interactive Menu Data & Application Logic
   ============================================================ */

const CATEGORIES = [
  { id: "all", label: "All Dishes" },
  { id: "starters", label: "Starters" },
  { id: "mains", label: "Wood-Fired Mains" },
  { id: "pasta", label: "Pasta & Grains" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" },
];

const DISHES = [
  // Starters
  {
    id: "whipped-feta",
    name: "Whipped Feta & Charred Flatbread",
    category: "starters",
    price: 15,
    image: "images/whipped-feta.jpg",
    shortDesc:
      "Creamy barrel-aged feta swirled with wildflower honey, toasted pistachios, pomegranate, Aleppo chili, and blistered sourdough.",
    story:
      "Our sourdough rests 48 hours before hitting the hearth floor for a smoky, pillowy crust.",
    ingredients: [
      "Barrel-aged sheep's feta",
      "Wildflower honey",
      "Pistachios",
      "Pomegranate",
      "Aleppo chili",
      "Sourdough flatbread",
    ],
    dietary: ["V"],
    spice: 1,
    prepTime: 10,
    calories: "480 kcal",
    chefPick: true,
    allergens: ["Dairy", "Gluten", "Tree nuts"],
    pairingId: "blood-orange-spritz",
    optionsTitle: "Flatbread Style",
    options: [
      { label: "House Sourdough Flatbread", delta: 0 },
      { label: "Gluten-Free Seeded Crisp", delta: 2 },
      { label: "Extra Flatbread Basket", delta: 4 },
    ],
  },
  {
    id: "octopus-carpaccio",
    name: "Citrus Octopus Carpaccio",
    category: "starters",
    price: 19,
    image: "images/octopus-carpaccio.jpg",
    shortDesc:
      "Paper-thin charred octopus dressed with ruby blood orange segments, shaved fennel, green herb oil, and flaky sea salt.",
    story:
      "Slow-braised in aromatic broth, chilled overnight, and pressed for a silky citrus-forward bite.",
    ingredients: [
      "Charred octopus",
      "Blood orange",
      "Shaved fennel",
      "Chive herb oil",
      "Sea salt flakes",
      "Micro-coriander",
    ],
    dietary: ["GF"],
    spice: 0,
    prepTime: 12,
    calories: "290 kcal",
    chefPick: false,
    allergens: ["Mollusks"],
    pairingId: "blood-orange-spritz",
    optionsTitle: "Portion",
    options: [
      { label: "Small Plate", delta: 0 },
      { label: "Sharing Plate (2×)", delta: 14 },
    ],
  },
  {
    id: "crispy-artichokes",
    name: "Crispy Roman Artichokes",
    category: "starters",
    price: 16,
    image: "images/crispy-artichokes.jpg",
    shortDesc:
      "Golden flash-crisped artichoke hearts with curled tender petals, charred lemon, flaky salt, and lemon-herb aioli.",
    story:
      "Inspired by Trastevere street stalls—crisp outside, buttery inside, bright with preserved lemon.",
    ingredients: [
      "Baby Roman artichokes",
      "Preserved lemon",
      "Vegan herb aioli",
      "Garlic",
      "Parsley",
      "Maldon salt",
    ],
    dietary: ["V", "VG", "GF"],
    spice: 0,
    prepTime: 14,
    calories: "360 kcal",
    chefPick: false,
    allergens: ["None listed"],
    pairingId: "rosemary-negroni",
    optionsTitle: "Finish",
    options: [
      { label: "Classic Lemon-Herb Aioli", delta: 0 },
      { label: "Chili-Calabrian Aioli", delta: 1 },
    ],
  },

  // Mains
  {
    id: "wood-fired-branzino",
    name: "Wood-Fired Whole Branzino",
    category: "mains",
    price: 38,
    image: "images/wood-fired-branzino.jpg",
    shortDesc:
      "Oak-roasted Mediterranean sea bass stuffed with charred lemon and rosemary, finished with blistered tomatoes, olives, and capers.",
    story:
      "Line-caught and roasted whole on the bone so the flesh stays delicate, sweet, and lightly perfumed by oak smoke.",
    ingredients: [
      "Whole branzino",
      "Charred lemon",
      "Fresh rosemary",
      "Cherry tomatoes",
      "Castelvetrano olives",
      "Brined capers",
    ],
    dietary: ["GF"],
    spice: 0,
    prepTime: 24,
    calories: "540 kcal",
    chefPick: true,
    allergens: ["Fish"],
    pairingId: "blood-orange-spritz",
    optionsTitle: "Preparation",
    options: [
      { label: "Roasted Whole (bone-in)", delta: 0 },
      { label: "Tableside Filleted", delta: 4 },
    ],
  },
  {
    id: "harissa-lamb-chops",
    name: "Harissa-Spiced Lamb Chops",
    category: "mains",
    price: 36,
    image: "images/harissa-lamb-chops.jpg",
    shortDesc:
      "Seared double-cut lamb chops lacquered in smoky rose harissa over cool herbed labneh, pickled red onion, mint, and pine nuts.",
    story:
      "We blend toasted caraway, coriander, and sun-dried chilies in-house for a warm, layered heat.",
    ingredients: [
      "Pasture-raised lamb",
      "House rose harissa",
      "Strained labneh",
      "Fresh mint",
      "Toasted pine nuts",
      "Pickled red onion",
    ],
    dietary: ["GF"],
    spice: 2,
    prepTime: 22,
    calories: "690 kcal",
    chefPick: false,
    allergens: ["Dairy", "Tree nuts"],
    pairingId: "rosemary-negroni",
    optionsTitle: "Temperature",
    options: [
      { label: "Medium-Rare (Chef's Rec)", delta: 0 },
      { label: "Medium", delta: 0 },
      { label: "Add Extra Lamb Chop", delta: 11 },
    ],
  },
  {
    id: "cauliflower-steak",
    name: "Charred Cauliflower Steak",
    category: "mains",
    price: 25,
    image: "images/cauliflower-steak.jpg",
    shortDesc:
      "Caramelized oak-roasted cauliflower resting on vibrant green herb tahini, crowned with spiced dukkah, golden raisins, and cilantro.",
    story:
      "Slow-roasted until nutty and tender, then blistered over white oak embers for a crisp crust.",
    ingredients: [
      "Heirloom cauliflower",
      "Herb tahini",
      "Spiced dukkah",
      "Golden raisins",
      "Smoked paprika",
      "Fresh cilantro",
    ],
    dietary: ["V", "VG", "GF"],
    spice: 2,
    prepTime: 20,
    calories: "420 kcal",
    chefPick: false,
    allergens: ["Sesame", "Tree nuts"],
    pairingId: "blood-orange-spritz",
    optionsTitle: "Heat Level",
    options: [
      { label: "Warm & Aromatic", delta: 0 },
      { label: "Extra Harissa Drizzle", delta: 2 },
    ],
  },

  // Pasta & Grains
  {
    id: "saffron-orzo",
    name: "Saffron Seafood Orzo",
    category: "pasta",
    price: 29,
    image: "images/saffron-orzo.jpg",
    shortDesc:
      "Velvety golden saffron-infused orzo crowned with seared wild prawns, sweet mussels, spring peas, lemon zest, and flat-leaf parsley.",
    story:
      "Simmered risotto-style in roasted shell stock with Kashmiri saffron threads for a luminous finish.",
    ingredients: [
      "Semolina orzo",
      "Saffron threads",
      "Wild prawns",
      "Black mussels",
      "Sweet peas",
      "Lemon zest",
    ],
    dietary: [],
    spice: 1,
    prepTime: 18,
    calories: "610 kcal",
    chefPick: true,
    allergens: ["Shellfish", "Gluten", "Dairy"],
    pairingId: "blood-orange-spritz",
    optionsTitle: "Add-ons",
    options: [
      { label: "Classic Seafood Orzo", delta: 0 },
      { label: "Extra Seared Prawns (3 pcs)", delta: 9 },
    ],
  },
  {
    id: "truffle-pappardelle",
    name: "Wild Mushroom Pappardelle",
    category: "pasta",
    price: 26,
    image: "images/truffle-pappardelle.jpg",
    shortDesc:
      "Hand-cut ribbon pasta tossed with roasted chanterelles and cremini mushrooms, browned butter, fresh thyme, and aged Pecorino.",
    story:
      "Rolled fresh each afternoon using golden duck-egg dough for a rich, silky bite.",
    ingredients: [
      "Fresh egg pappardelle",
      "Golden chanterelles",
      "Cremini mushrooms",
      "Lemon thyme",
      "Cultured butter",
      "Aged Pecorino",
    ],
    dietary: ["V"],
    spice: 0,
    prepTime: 16,
    calories: "580 kcal",
    chefPick: false,
    allergens: ["Gluten", "Dairy", "Eggs"],
    pairingId: "rosemary-negroni",
    optionsTitle: "Finish",
    options: [
      { label: "Aged Pecorino & Thyme", delta: 0 },
      { label: "Shaved Black Truffle", delta: 8 },
    ],
  },

  // Desserts
  {
    id: "pistachio-cake",
    name: "Pistachio & Olive Oil Cake",
    category: "desserts",
    price: 13,
    image: "images/pistachio-cake.jpg",
    shortDesc:
      "Moist citrus-scented olive oil sponge layered with whipped mascarpone, crushed green pistachios, and orange blossom syrup.",
    story:
      "Baked with early-harvest extra virgin olive oil for a tender crumb that lingers beautifully.",
    ingredients: [
      "Sicilian olive oil",
      "Bronte pistachios",
      "Mascarpone cream",
      "Orange blossom water",
      "Lemon zest",
      "Edible petals",
    ],
    dietary: ["V"],
    spice: 0,
    prepTime: 8,
    calories: "390 kcal",
    chefPick: false,
    allergens: ["Gluten", "Dairy", "Eggs", "Tree nuts"],
    pairingId: "blood-orange-spritz",
  },
  {
    id: "honey-fig-tart",
    name: "Burnt Honey & Fig Tart",
    category: "desserts",
    price: 14,
    image: "images/honey-fig-tart.jpg",
    shortDesc:
      "Caramelized honey custard baked in a flaky almond crust, crowned with fresh black mission figs, thyme sprigs, and sea salt.",
    story:
      "We caramelize raw hillside honey until deep amber before folding it gently into vanilla cream.",
    ingredients: [
      "Caramelized raw honey",
      "Black mission figs",
      "Almond pâte sucrée",
      "Vanilla bean custard",
      "Fresh thyme",
      "Flaky salt",
    ],
    dietary: ["V"],
    spice: 0,
    prepTime: 8,
    calories: "410 kcal",
    chefPick: true,
    allergens: ["Gluten", "Dairy", "Eggs", "Tree nuts"],
    pairingId: "rosemary-negroni",
  },

  // Drinks
  {
    id: "blood-orange-spritz",
    name: "Blood Orange & Thyme Spritz",
    category: "drinks",
    price: 14,
    image: "images/blood-orange-spritz.jpg",
    shortDesc:
      "Fresh-pressed ruby blood orange, bright bitter aperitivo, crisp sparkling wine, and garden thyme over crystal ice.",
    story:
      "Effervescent, bittersweet, and effortless—our signature golden-hour aperitif.",
    ingredients: [
      "Blood orange juice",
      "Italian bitter aperitivo",
      "Dry sparkling wine",
      "Thyme sprig",
      "Soda splash",
    ],
    dietary: ["V", "VG", "GF"],
    spice: 0,
    prepTime: 5,
    calories: "155 kcal",
    chefPick: false,
    allergens: ["Sulfites"],
    optionsTitle: "Style",
    options: [
      { label: "Classic Alcoholic", delta: 0 },
      { label: "Zero-Proof Botanical", delta: -2 },
    ],
  },
  {
    id: "rosemary-negroni",
    name: "Smoked Rosemary Negroni",
    category: "drinks",
    price: 16,
    image: "images/rosemary-negroni.jpg",
    shortDesc:
      "Botanical gin, sweet vermouth, and ruby bitter stirred over a hand-cut ice cube with torched rosemary and orange oil.",
    story:
      "Kissed with a whisper of charred courtyard rosemary right before serving.",
    ingredients: [
      "Mediterranean gin",
      "Red bitter liqueur",
      "Sweet vermouth",
      "Torched rosemary",
      "Expressed orange peel",
    ],
    dietary: ["V", "VG", "GF"],
    spice: 0,
    prepTime: 5,
    calories: "190 kcal",
    chefPick: true,
    allergens: ["Sulfites"],
    optionsTitle: "Spirit Choice",
    options: [
      { label: "House Botanical Gin", delta: 0 },
      { label: "Mezcal Variation", delta: 2 },
    ],
  },
];

// ============================================================
// State Management
// ============================================================
const STORAGE_KEY_SAVED = "ember_olive_saved_v1";
const STORAGE_KEY_TRAY = "ember_olive_tray_v1";

const state = {
  category: "all",
  search: "",
  sort: "featured",
  view: "grid",
  filters: new Set(),
  service: "dine-in",
  saved: new Set(loadJson(STORAGE_KEY_SAVED, [])),
  tray: loadJson(STORAGE_KEY_TRAY, []),
  activeDishId: null,
  modalQty: 1,
  modalOptionIdx: 0,
  orderConfirmed: false,
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore storage errors
  }
}

function formatMoney(num) {
  return Number.isInteger(num) ? `$${num}` : `$${num.toFixed(2)}`;
}

function formatMoneyExact(num) {
  return `$${num.toFixed(2)}`;
}

function getCategoryLabel(id) {
  const cat = CATEGORIES.find((c) => c.id === id);
  return cat ? cat.label : id;
}

function getDishById(id) {
  return DISHES.find((d) => d.id === id);
}

function spiceLabel(level) {
  if (level <= 0) return "Mild";
  return `${"🌶".repeat(level)} ${level === 1 ? "Gentle" : level === 2 ? "Warm" : "Bold"}`;
}

// ============================================================
// DOM Refs
// ============================================================
const els = {
  categoryTabs: document.getElementById("categoryTabs"),
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  sortSelect: document.getElementById("sortSelect"),
  filterChips: document.getElementById("filterChips"),
  savedCount: document.getElementById("savedCount"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  emptyResetBtn: document.getElementById("emptyResetBtn"),
  resultsSummary: document.getElementById("resultsSummary"),
  menuGrid: document.getElementById("menuGrid"),
  emptyState: document.getElementById("emptyState"),
  viewBtns: document.querySelectorAll(".view-btn"),

  // Dish modal
  dishModalBackdrop: document.getElementById("dishModalBackdrop"),
  closeDishModalBtn: document.getElementById("closeDishModalBtn"),
  modalDishImg: document.getElementById("modalDishImg"),
  modalFavBtn: document.getElementById("modalFavBtn"),
  modalBadges: document.getElementById("modalBadges"),
  modalCategory: document.getElementById("modalCategory"),
  modalDishTitle: document.getElementById("modalDishTitle"),
  modalDishPrice: document.getElementById("modalDishPrice"),
  modalDishDesc: document.getElementById("modalDishDesc"),
  modalDishStory: document.getElementById("modalDishStory"),
  modalPrep: document.getElementById("modalPrep"),
  modalCalories: document.getElementById("modalCalories"),
  modalSpice: document.getElementById("modalSpice"),
  modalIngredients: document.getElementById("modalIngredients"),
  modalAllergens: document.getElementById("modalAllergens"),
  modalOptionsBlock: document.getElementById("modalOptionsBlock"),
  modalOptionsTitle: document.getElementById("modalOptionsTitle"),
  modalOptions: document.getElementById("modalOptions"),
  modalNoteInput: document.getElementById("modalNoteInput"),
  modalPairingCard: document.getElementById("modalPairingCard"),
  modalPairingName: document.getElementById("modalPairingName"),
  modalPairingBtn: document.getElementById("modalPairingBtn"),
  modalQtyDec: document.getElementById("modalQtyDec"),
  modalQtyInc: document.getElementById("modalQtyInc"),
  modalQtyVal: document.getElementById("modalQtyVal"),
  modalAddBtn: document.getElementById("modalAddBtn"),
  modalAddTotal: document.getElementById("modalAddTotal"),

  // Tray drawer
  openTrayBtn: document.getElementById("openTrayBtn"),
  trayCount: document.getElementById("trayCount"),
  trayBackdrop: document.getElementById("trayBackdrop"),
  closeTrayBtn: document.getElementById("closeTrayBtn"),
  trayItems: document.getElementById("trayItems"),
  trayEmpty: document.getElementById("trayEmpty"),
  trayFooter: document.getElementById("trayFooter"),
  trayConfirmation: document.getElementById("trayConfirmation"),
  confirmSummary: document.getElementById("confirmSummary"),
  confirmTicket: document.getElementById("confirmTicket"),
  newOrderBtn: document.getElementById("newOrderBtn"),
  traySubtotal: document.getElementById("traySubtotal"),
  trayTax: document.getElementById("trayTax"),
  trayTotal: document.getElementById("trayTotal"),
  placeOrderBtn: document.getElementById("placeOrderBtn"),
  clearTrayBtn: document.getElementById("clearTrayBtn"),
  serviceBtns: document.querySelectorAll(".service-btn"),
  floatingTrayPill: document.getElementById("floatingTrayPill"),
  floatingTrayCount: document.getElementById("floatingTrayCount"),
  floatingTrayTotal: document.getElementById("floatingTrayTotal"),

  // Reserve modal
  reserveModalBackdrop: document.getElementById("reserveModalBackdrop"),
  openReserveBtn: document.getElementById("openReserveBtn"),
  heroReserveBtn: document.getElementById("heroReserveBtn"),
  visitReserveBtn: document.getElementById("visitReserveBtn"),
  closeReserveBtn: document.getElementById("closeReserveBtn"),
  reserveForm: document.getElementById("reserveForm"),
  reserveSuccess: document.getElementById("reserveSuccess"),
  reserveSuccessText: document.getElementById("reserveSuccessText"),
  reserveDoneBtn: document.getElementById("reserveDoneBtn"),
  resDate: document.getElementById("resDate"),
  resTime: document.getElementById("resTime"),
  resGuests: document.getElementById("resGuests"),
  resSeating: document.getElementById("resSeating"),
  resName: document.getElementById("resName"),

  // Story shortcut
  viewBranzinoBtn: document.getElementById("viewBranzinoBtn"),

  // Toast
  toastRegion: document.getElementById("toastRegion"),
};

// ============================================================
// Filtering & Rendering
// ============================================================
function getFilteredDishes() {
  const q = state.search.trim().toLowerCase();

  let list = DISHES.filter((dish) => {
    if (state.category !== "all" && dish.category !== state.category) {
      return false;
    }

    for (const f of state.filters) {
      if (f === "chef" && !dish.chefPick) return false;
      if (f === "spicy" && dish.spice < 1) return false;
      if (f === "saved" && !state.saved.has(dish.id)) return false;
      if ((f === "V" || f === "VG" || f === "GF") && !dish.dietary.includes(f)) {
        return false;
      }
    }

    if (q) {
      const haystack = [
        dish.name,
        dish.shortDesc,
        dish.story,
        getCategoryLabel(dish.category),
        ...dish.ingredients,
        ...dish.dietary,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  switch (state.sort) {
    case "price-asc":
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case "spice-desc":
      list = [...list].sort((a, b) => b.spice - a.spice || a.price - b.price);
      break;
    case "prep-asc":
      list = [...list].sort((a, b) => a.prepTime - b.prepTime);
      break;
    default:
      break;
  }

  return list;
}

function renderCategories() {
  els.categoryTabs.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat.id === "all"
        ? DISHES.length
        : DISHES.filter((d) => d.category === cat.id).length;
    const active = state.category === cat.id;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${active}"
        class="tab-btn ${active ? "is-active" : ""}"
        data-category="${cat.id}"
      >
        <span>${cat.label}</span>
        <span class="tab-count">${count}</span>
      </button>
    `;
  }).join("");
}

function renderMenu() {
  const dishes = getFilteredDishes();
  const hasFilters =
    state.category !== "all" || state.filters.size > 0 || state.search.trim().length > 0;

  els.resetFiltersBtn.hidden = !hasFilters;
  els.clearSearchBtn.hidden = state.search.length === 0;
  els.savedCount.textContent = String(state.saved.size);

  const catText =
    state.category === "all" ? "full menu" : getCategoryLabel(state.category).toLowerCase();
  els.resultsSummary.textContent = `Showing ${dishes.length} of ${DISHES.length} dishes · ${catText}`;

  els.menuGrid.classList.toggle("is-list", state.view === "list");

  if (dishes.length === 0) {
    els.menuGrid.innerHTML = "";
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  els.menuGrid.innerHTML = dishes
    .map((dish) => {
      const saved = state.saved.has(dish.id);
      const badges = [
        dish.chefPick ? `<span class="badge badge-chef">★ Chef's Pick</span>` : "",
        dish.spice >= 2 ? `<span class="badge badge-spicy">🌶 Spicy</span>` : "",
      ]
        .filter(Boolean)
        .join("");

      const dietaryPills = dish.dietary
        .map((tag) => `<span class="diet-pill">${tag}</span>`)
        .join("");

      return `
        <article class="dish-card" data-dish-id="${dish.id}" tabindex="0" role="button" aria-label="View details for ${dish.name}, ${formatMoney(dish.price)}">
          <div class="dish-media">
            <img src="${dish.image}" alt="${dish.name}" />
            <div class="card-badges">${badges}</div>
            <button
              type="button"
              class="fav-btn ${saved ? "is-saved" : ""}"
              data-fav-id="${dish.id}"
              aria-label="${saved ? "Remove from saved" : "Save dish"}"
              aria-pressed="${saved}"
            >
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 20.4s-7.5-4.7-9.6-9.1C.7 7.6 3.1 4 6.8 4c2.1 0 3.7 1.1 5.2 2.8C13.5 5.1 15.1 4 17.2 4c3.7 0 6.1 3.6 4.4 7.3-2.1 4.4-9.6 9.1-9.6 9.1Z" />
              </svg>
            </button>
          </div>
          <div class="dish-body">
            <div class="dish-cat-row">
              <span class="dish-cat">${getCategoryLabel(dish.category)}</span>
              <div class="dietary-pills">${dietaryPills}</div>
            </div>
            <div class="dish-title-row">
              <h3 class="dish-title">${dish.name}</h3>
              <span class="dish-price">${formatMoney(dish.price)}</span>
            </div>
            <p class="dish-desc">${dish.shortDesc}</p>
            <div class="dish-footer">
              <span class="dish-meta">
                <span>${dish.prepTime} min</span>
                ${dish.spice > 0 ? `<span>${"🌶".repeat(dish.spice)}</span>` : ""}
              </span>
              <button type="button" class="quick-add-btn" data-quick-add="${dish.id}">
                + Add
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// ============================================================
// Dish Detail Modal
// ============================================================
function openDishModal(dishId) {
  const dish = getDishById(dishId);
  if (!dish) return;

  state.activeDishId = dish.id;
  state.modalQty = 1;
  state.modalOptionIdx = 0;

  els.modalDishImg.src = dish.image;
  els.modalDishImg.alt = dish.name;
  els.modalCategory.textContent = getCategoryLabel(dish.category);
  els.modalDishTitle.textContent = dish.name;
  els.modalDishPrice.textContent = formatMoney(dish.price);
  els.modalDishDesc.textContent = dish.shortDesc;
  els.modalDishStory.textContent = dish.story;
  els.modalPrep.textContent = `${dish.prepTime} min`;
  els.modalCalories.textContent = dish.calories;
  els.modalSpice.textContent = spiceLabel(dish.spice);
  els.modalNoteInput.value = "";

  // Favorite button state
  const isSaved = state.saved.has(dish.id);
  els.modalFavBtn.classList.toggle("is-saved", isSaved);
  els.modalFavBtn.setAttribute("aria-pressed", String(isSaved));

  // Badges on image
  const badgeHtml = [];
  if (dish.chefPick) badgeHtml.push(`<span class="badge badge-chef">★ Chef's Pick</span>`);
  dish.dietary.forEach((d) =>
    badgeHtml.push(`<span class="badge" style="background:rgba(255,255,255,0.92);color:#3d4f3c;">${d}</span>`)
  );
  els.modalBadges.innerHTML = badgeHtml.join("");

  // Ingredients
  els.modalIngredients.innerHTML = dish.ingredients
    .map((ing) => `<span class="ingredient-pill">${ing}</span>`)
    .join("");

  // Allergens
  els.modalAllergens.textContent = `Contains / Allergens: ${dish.allergens.join(", ")}.`;

  // Options
  if (dish.options && dish.options.length > 0) {
    els.modalOptionsBlock.hidden = false;
    els.modalOptionsTitle.textContent = dish.optionsTitle || "Options";
    renderModalOptions(dish);
  } else {
    els.modalOptionsBlock.hidden = true;
    els.modalOptions.innerHTML = "";
  }

  // Pairing
  const paired = dish.pairingId ? getDishById(dish.pairingId) : null;
  if (paired) {
    els.modalPairingCard.hidden = false;
    els.modalPairingName.textContent = `${paired.name} (${formatMoney(paired.price)})`;
    els.modalPairingBtn.dataset.pairingId = paired.id;
  } else {
    els.modalPairingCard.hidden = true;
  }

  updateModalTotals();

  els.dishModalBackdrop.hidden = false;
  document.body.classList.add("no-scroll");
  els.closeDishModalBtn.focus();
}

function renderModalOptions(dish) {
  els.modalOptions.innerHTML = dish.options
    .map((opt, idx) => {
      const selected = idx === state.modalOptionIdx;
      const deltaText =
        opt.delta === 0
          ? "Included"
          : opt.delta > 0
            ? `+${formatMoney(opt.delta)}`
            : formatMoney(opt.delta);
      return `
        <button type="button" class="option-item ${selected ? "is-selected" : ""}" data-opt-idx="${idx}" aria-pressed="${selected}">
          <span>${opt.label}</span>
          <span class="option-delta">${deltaText}</span>
        </button>
      `;
    })
    .join("");
}

function updateModalTotals() {
  const dish = getDishById(state.activeDishId);
  if (!dish) return;
  const opt = dish.options?.[state.modalOptionIdx];
  const unitPrice = Math.max(0, dish.price + (opt ? opt.delta : 0));
  els.modalQtyVal.textContent = String(state.modalQty);
  els.modalAddTotal.textContent = formatMoney(unitPrice * state.modalQty);
  els.modalDishPrice.textContent = formatMoney(unitPrice);
}

function closeDishModal() {
  els.dishModalBackdrop.hidden = true;
  state.activeDishId = null;
  if (els.trayBackdrop.hidden && els.reserveModalBackdrop.hidden) {
    document.body.classList.remove("no-scroll");
  }
}

// ============================================================
// Favorites
// ============================================================
function toggleFavorite(dishId) {
  const dish = getDishById(dishId);
  if (!dish) return;

  if (state.saved.has(dishId)) {
    state.saved.delete(dishId);
    showToast(`Removed ${dish.name} from saved`);
  } else {
    state.saved.add(dishId);
    showToast(`Saved ${dish.name}`);
  }

  saveJson(STORAGE_KEY_SAVED, Array.from(state.saved));
  renderMenu();

  if (state.activeDishId === dishId) {
    const saved = state.saved.has(dishId);
    els.modalFavBtn.classList.toggle("is-saved", saved);
    els.modalFavBtn.setAttribute("aria-pressed", String(saved));
  }
}

// ============================================================
// Tasting Tray (Cart)
// ============================================================
function addToTray(dishId, optionLabel = "", unitPriceOverride = null, qty = 1, note = "") {
  const dish = getDishById(dishId);
  if (!dish) return;

  const cleanNote = note.trim();
  const unitPrice = unitPriceOverride !== null ? unitPriceOverride : dish.price;
  const key = `${dishId}::${optionLabel}::${cleanNote.toLowerCase()}`;

  const existing = state.tray.find((item) => item.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    state.tray.push({
      key,
      dishId,
      optionLabel,
      unitPrice,
      qty,
      note: cleanNote,
    });
  }

  state.orderConfirmed = false;
  saveJson(STORAGE_KEY_TRAY, state.tray);
  renderTray();
  pulseTrayBadge();
  showToast(`Added ${qty > 1 ? `${qty}× ` : ""}${dish.name} to tray`);
}

function updateTrayQty(key, delta) {
  const idx = state.tray.findIndex((i) => i.key === key);
  if (idx === -1) return;
  state.tray[idx].qty += delta;
  if (state.tray[idx].qty <= 0) {
    state.tray.splice(idx, 1);
  }
  saveJson(STORAGE_KEY_TRAY, state.tray);
  renderTray();
}

function removeTrayItem(key) {
  state.tray = state.tray.filter((i) => i.key !== key);
  saveJson(STORAGE_KEY_TRAY, state.tray);
  renderTray();
}

function renderTray() {
  const totalCount = state.tray.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.tray.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const tax = subtotal * 0.08;
  const grandTotal = subtotal + tax;

  els.trayCount.textContent = String(totalCount);
  els.floatingTrayCount.textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"}`;
  els.floatingTrayTotal.textContent = formatMoneyExact(grandTotal);
  els.floatingTrayPill.hidden = totalCount === 0;

  if (state.orderConfirmed) {
    els.trayItems.hidden = true;
    els.trayEmpty.hidden = true;
    els.trayFooter.hidden = true;
    els.trayConfirmation.hidden = false;
    return;
  }

  els.trayConfirmation.hidden = true;

  if (state.tray.length === 0) {
    els.trayItems.hidden = true;
    els.trayFooter.hidden = true;
    els.trayEmpty.hidden = false;
    els.trayItems.innerHTML = "";
    return;
  }

  els.trayItems.hidden = false;
  els.trayFooter.hidden = false;
  els.trayEmpty.hidden = true;

  els.trayItems.innerHTML = state.tray
    .map((item) => {
      const dish = getDishById(item.dishId);
      if (!dish) return "";
      const metaParts = [];
      if (item.optionLabel) metaParts.push(item.optionLabel);
      if (item.note) metaParts.push(`Note: “${escapeHtml(item.note)}”`);
      return `
        <div class="tray-item">
          <img src="${dish.image}" alt="${dish.name}" />
          <div>
            <div class="tray-item-top">
              <h4 class="tray-item-title">${dish.name}</h4>
              <span class="tray-item-price">${formatMoney(item.unitPrice * item.qty)}</span>
            </div>
            <p class="tray-item-meta">${metaParts.length ? metaParts.join(" · ") : "Standard preparation"}</p>
            <div class="tray-item-actions">
              <div class="tray-mini-stepper">
                <button type="button" data-tray-dec="${escapeAttr(item.key)}" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button type="button" data-tray-inc="${escapeAttr(item.key)}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="tray-remove-btn" data-tray-remove="${escapeAttr(item.key)}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  els.traySubtotal.textContent = formatMoneyExact(subtotal);
  els.trayTax.textContent = formatMoneyExact(tax);
  els.trayTotal.textContent = formatMoneyExact(grandTotal);
}

function pulseTrayBadge() {
  els.trayCount.classList.remove("bump");
  void els.trayCount.offsetWidth;
  els.trayCount.classList.add("bump");
  setTimeout(() => els.trayCount.classList.remove("bump"), 280);
}

function openTray() {
  els.trayBackdrop.hidden = false;
  document.body.classList.add("no-scroll");
  els.closeTrayBtn.focus();
}

function closeTray() {
  els.trayBackdrop.hidden = true;
  if (els.dishModalBackdrop.hidden && els.reserveModalBackdrop.hidden) {
    document.body.classList.remove("no-scroll");
  }
}

// ============================================================
// Reservation Modal
// ============================================================
function openReserveModal() {
  if (!els.resDate.value) {
    const today = new Date().toISOString().split("T")[0];
    els.resDate.value = today;
    els.resDate.min = today;
  }
  els.reserveForm.hidden = false;
  els.reserveSuccess.hidden = true;
  els.reserveModalBackdrop.hidden = false;
  document.body.classList.add("no-scroll");
}

function closeReserveModal() {
  els.reserveModalBackdrop.hidden = true;
  if (els.dishModalBackdrop.hidden && els.trayBackdrop.hidden) {
    document.body.classList.remove("no-scroll");
  }
}

// ============================================================
// Toast & Helpers
// ============================================================
function showToast(message) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  els.toastRegion.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 2400);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str);
}

function resetAllFilters() {
  state.category = "all";
  state.search = "";
  state.sort = "featured";
  state.filters.clear();
  els.searchInput.value = "";
  els.sortSelect.value = "featured";
  els.filterChips.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.remove("is-active");
    chip.setAttribute("aria-pressed", "false");
  });
  renderCategories();
  renderMenu();
}

// ============================================================
// Event Listeners
// ============================================================
els.categoryTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;
  state.category = btn.dataset.category;
  renderCategories();
  renderMenu();
});

els.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderMenu();
});

els.clearSearchBtn.addEventListener("click", () => {
  state.search = "";
  els.searchInput.value = "";
  els.searchInput.focus();
  renderMenu();
});

els.sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderMenu();
});

els.viewBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.view = btn.dataset.view;
    els.viewBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderMenu();
  });
});

els.filterChips.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  const f = chip.dataset.filter;
  if (state.filters.has(f)) {
    state.filters.delete(f);
    chip.classList.remove("is-active");
    chip.setAttribute("aria-pressed", "false");
  } else {
    state.filters.add(f);
    chip.classList.add("is-active");
    chip.setAttribute("aria-pressed", "true");
  }
  renderMenu();
});

els.resetFiltersBtn.addEventListener("click", resetAllFilters);
els.emptyResetBtn.addEventListener("click", resetAllFilters);

// Card interactions (delegate)
els.menuGrid.addEventListener("click", (e) => {
  const favBtn = e.target.closest("[data-fav-id]");
  if (favBtn) {
    e.stopPropagation();
    toggleFavorite(favBtn.dataset.favId);
    return;
  }

  const addBtn = e.target.closest("[data-quick-add]");
  if (addBtn) {
    e.stopPropagation();
    const id = addBtn.dataset.quickAdd;
    const dish = getDishById(id);
    const defaultOpt = dish?.options?.[0];
    addToTray(id, defaultOpt ? defaultOpt.label : "", dish ? dish.price + (defaultOpt?.delta || 0) : null, 1, "");
    addBtn.classList.add("added");
    addBtn.textContent = "✓ Added";
    setTimeout(() => {
      addBtn.classList.remove("added");
      addBtn.textContent = "+ Add";
    }, 950);
    return;
  }

  const card = e.target.closest(".dish-card");
  if (card) {
    openDishModal(card.dataset.dishId);
  }
});

els.menuGrid.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const card = e.target.closest(".dish-card");
  if (card && e.target === card) {
    e.preventDefault();
    openDishModal(card.dataset.dishId);
  }
});

// Dish Modal events
els.closeDishModalBtn.addEventListener("click", closeDishModal);
els.dishModalBackdrop.addEventListener("click", (e) => {
  if (e.target === els.dishModalBackdrop) closeDishModal();
});

els.modalFavBtn.addEventListener("click", () => {
  if (state.activeDishId) toggleFavorite(state.activeDishId);
});

els.modalOptions.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-opt-idx]");
  if (!btn) return;
  state.modalOptionIdx = Number(btn.dataset.optIdx);
  const dish = getDishById(state.activeDishId);
  if (dish) renderModalOptions(dish);
  updateModalTotals();
});

els.modalQtyDec.addEventListener("click", () => {
  state.modalQty = Math.max(1, state.modalQty - 1);
  updateModalTotals();
});

els.modalQtyInc.addEventListener("click", () => {
  state.modalQty = Math.min(20, state.modalQty + 1);
  updateModalTotals();
});

els.modalAddBtn.addEventListener("click", () => {
  const dish = getDishById(state.activeDishId);
  if (!dish) return;
  const opt = dish.options?.[state.modalOptionIdx];
  const unitPrice = Math.max(0, dish.price + (opt ? opt.delta : 0));
  addToTray(
    dish.id,
    opt ? opt.label : "",
    unitPrice,
    state.modalQty,
    els.modalNoteInput.value
  );
  closeDishModal();
});

els.modalPairingBtn.addEventListener("click", () => {
  const pairedId = els.modalPairingBtn.dataset.pairingId;
  if (pairedId) openDishModal(pairedId);
});

els.viewBranzinoBtn.addEventListener("click", () => openDishModal("wood-fired-branzino"));

// Tray events
els.openTrayBtn.addEventListener("click", openTray);
els.floatingTrayPill.addEventListener("click", openTray);
els.closeTrayBtn.addEventListener("click", closeTray);
els.trayBackdrop.addEventListener("click", (e) => {
  if (e.target === els.trayBackdrop) closeTray();
});

els.serviceBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.service = btn.dataset.service;
    els.serviceBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
  });
});

els.trayItems.addEventListener("click", (e) => {
  const dec = e.target.closest("[data-tray-dec]");
  if (dec) return updateTrayQty(dec.dataset.trayDec, -1);
  const inc = e.target.closest("[data-tray-inc]");
  if (inc) return updateTrayQty(inc.dataset.trayInc, 1);
  const rem = e.target.closest("[data-tray-remove]");
  if (rem) return removeTrayItem(rem.dataset.trayRemove);
});

els.clearTrayBtn.addEventListener("click", () => {
  state.tray = [];
  saveJson(STORAGE_KEY_TRAY, state.tray);
  renderTray();
  showToast("Tray cleared");
});

els.placeOrderBtn.addEventListener("click", () => {
  if (state.tray.length === 0) return;
  const count = state.tray.reduce((s, i) => s + i.qty, 0);
  const mode = state.service === "dine-in" ? "Dine-In Table" : "Takeaway Pickup";
  const ticket = `EO-${Math.floor(1000 + Math.random() * 9000)}`;
  els.confirmSummary.textContent = `Your ${count} ${count === 1 ? "dish has" : "dishes have"} been queued for ${mode}. Our kitchen team will confirm shortly.`;
  els.confirmTicket.textContent = `Ticket #${ticket}`;
  state.orderConfirmed = true;
  state.tray = [];
  saveJson(STORAGE_KEY_TRAY, state.tray);
  renderTray();
  showToast(`Order request #${ticket} sent!`);
});

els.newOrderBtn.addEventListener("click", () => {
  state.orderConfirmed = false;
  renderTray();
  closeTray();
});

// Reserve events
els.openReserveBtn.addEventListener("click", openReserveModal);
els.heroReserveBtn.addEventListener("click", openReserveModal);
els.visitReserveBtn.addEventListener("click", openReserveModal);
els.closeReserveBtn.addEventListener("click", closeReserveModal);
els.reserveDoneBtn.addEventListener("click", closeReserveModal);
els.reserveModalBackdrop.addEventListener("click", (e) => {
  if (e.target === els.reserveModalBackdrop) closeReserveModal();
});

els.reserveForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = els.resName.value.trim();
  const guests = els.resGuests.value;
  const time = els.resTime.options[els.resTime.selectedIndex].text;
  const seating = els.resSeating.value;
  els.reserveSuccessText.textContent = `Thank you, ${name}. Table request for ${guests} ${guests === "1" ? "guest" : "guests"} at ${time} (${seating}) on ${els.resDate.value} is confirmed.`;
  els.reserveForm.hidden = true;
  els.reserveSuccess.hidden = false;
  showToast("Table reservation confirmed");
});

// Global keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!els.dishModalBackdrop.hidden) closeDishModal();
    else if (!els.trayBackdrop.hidden) closeTray();
    else if (!els.reserveModalBackdrop.hidden) closeReserveModal();
  }
  if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
    e.preventDefault();
    els.searchInput.focus();
  }
});

// Initial Boot
renderCategories();
renderMenu();
renderTray();
