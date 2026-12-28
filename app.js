const products = [
  {
    id: "forest-friends",
    name: "أصدقاء الغابة",
    category: "animals",
    categoryName: "حيوانات الغابة",
    description: "١٦ رسمة واضحة للثعلب والدب وأصدقائهما في الغابة.",
    pageCount: 16,
    badge: "الأكثر حبًّا",
    art: "animals",
    emoji: "🦊",
    extra: "🐻",
  },
  {
    id: "little-drivers",
    name: "مغامرات على الطريق",
    category: "vehicles",
    categoryName: "سيارات ومركبات",
    description: "١٦ مركبة ممتعة من سيارة العائلة إلى صاروخ الفضاء.",
    pageCount: 16,
    badge: "للأبطال",
    art: "vehicles",
    emoji: "🚗",
    extra: "🚙",
  },
  {
    id: "magic-garden",
    name: "حديقة الخيال",
    category: "fantasy",
    categoryName: "عالم الخيال",
    description: "١٦ رسمة سحرية من الجنيات إلى قلعة الأمنيات.",
    pageCount: 16,
    badge: "عالم ساحر",
    art: "fantasy",
    emoji: "🦋",
    extra: "🌷",
  },
  {
    id: "happy-letters",
    name: "حروفي الأولى",
    category: "learning",
    categoryName: "تعلّم والعب",
    description: "الحروف العربية الـ٢٨ مع رسمة لكل حرف.",
    pageCount: 28,
    badge: "تعلّم والعب",
    art: "learning",
    emoji: "🔤",
    extra: "⭐",
  },
  {
    id: "ocean-explorers",
    name: "مستكشفو البحار",
    category: "ocean",
    categoryName: "عالم البحار",
    description: "١٦ رسمة بحرية، من السمكة المهرّجة حتى كنز الأعماق.",
    pageCount: 16,
    badge: "جديد",
    art: "ocean",
    emoji: "🐠",
    extra: "🐙",
  },
  {
    id: "farm-day",
    name: "يوم في المزرعة",
    category: "farm",
    categoryName: "حيوانات المزرعة",
    description: "١٦ رسمة للحيوانات وجرّار المزرعة وحصاد التفاح.",
    pageCount: 16,
    badge: "١٦ صفحة",
    art: "farm",
    emoji: "🐮",
    extra: "🐥",
  },
];

const productGrid = document.querySelector("#product-grid");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const toast = document.querySelector("#toast");
let selectedCategory = "all";
let toastTimeout;

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("ar");
  let visibleProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = `${product.name} ${product.categoryName} ${product.description}`
      .toLocaleLowerCase("ar")
      .includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  if (sortSelect.value === "pages-high") {
    visibleProducts = [...visibleProducts].sort((a, b) => b.pageCount - a.pageCount);
  } else if (sortSelect.value === "name") {
    visibleProducts = [...visibleProducts].sort((a, b) => a.name.localeCompare(b.name, "ar"));
  }

  productGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-art art-${product.art}">
            <span class="art-sticker">${product.badge}</span>
            <span class="art-stars star-a" aria-hidden="true">✦</span>
            <span class="art-stars star-b" aria-hidden="true">✧</span>
            <span class="product-emoji" role="img" aria-label="${product.categoryName}">${product.emoji}</span>
          </div>
          <div class="product-info">
            <div class="product-topline">
              <span class="product-category">${product.categoryName}</span>
              <span class="product-pages">${new Intl.NumberFormat("ar-SA").format(product.pageCount)} صفحة تلوين</span>
            </div>
            <h3>${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-bottom">
              <span class="free-label">معاينة · ٣ صفحات</span>
              <a class="download-button" href="previews/${product.id}-preview.pdf" target="_blank" rel="noopener" aria-label="معاينة ثلاث صفحات من دفتر ${product.name}">
                <span aria-hidden="true">↗</span> شاهدي المعاينة
              </a>
            </div>
          </div>
        </article>`,
    )
    .join("");

  emptyState.hidden = visibleProducts.length > 0;
  productGrid.hidden = visibleProducts.length === 0;
}

function showToast(message) {
  window.clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelector(".category-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  document.querySelectorAll(".category-chip").forEach((chip) => {
    const isActive = chip === button;
    chip.classList.toggle("active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  });
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const emailInput = document.querySelector("#email-input");
  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
    return;
  }
  showToast("شكرًا لانضمامك! سنشاركك أفكارًا ملوّنة قريبًا 💌");
  event.currentTarget.reset();
});

renderProducts();
