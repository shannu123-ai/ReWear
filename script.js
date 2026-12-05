
/* =========================================
   REWEAR — SUSTAINABLE FASHION MARKETPLACE
   Main JavaScript
========================================= */

"use strict";

/* =========================================
   1. PRODUCT DATABASE
========================================= */

const products = [
    {
        id: 1,
        name: "Oversized Graphic Streetwear Tee",
        brand: "H&M",
        audience: "Women",
        category: "Tops",
        aesthetic: "Streetwear",
        occasion: "College Fits",
        price: 499,
        originalPrice: 999,
        size: "M",
        colour: "Black",
        condition: "Like New",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Trending",
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=700",
        description: "A relaxed oversized graphic tee for effortless everyday styling."
    },
    {
        id: 2,
        name: "Classic Wide-Leg Denim Jeans",
        brand: "Zara",
        audience: "Women",
        category: "Bottomwear",
        aesthetic: "Y2K",
        occasion: "College Fits",
        price: 899,
        originalPrice: 1799,
        size: "28",
        colour: "Blue",
        condition: "Excellent",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Pre-loved Find",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700",
        description: "Classic wide-leg denim with a flattering fit and timeless finish."
    },
    {
        id: 3,
        name: "Elegant Satin Evening Dress",
        brand: "Mango",
        audience: "Women",
        category: "Dresses",
        aesthetic: "Party Nights",
        occasion: "Date Night",
        price: 1299,
        originalPrice: 2599,
        size: "S",
        colour: "Purple",
        condition: "Like New",
        season: "Summer",
        ageGroup: "Adults",
        badge: "Popular",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=700",
        description: "A refined satin-inspired evening look for celebrations and special plans."
    },
    {
        id: 4,
        name: "Soft Pastel Cardigan",
        brand: "Forever 21",
        audience: "Women",
        category: "Tops",
        aesthetic: "Soft Girl",
        occasion: "College Fits",
        price: 699,
        originalPrice: 1399,
        size: "M",
        colour: "Pink",
        condition: "Excellent",
        season: "Winter",
        ageGroup: "Adults",
        badge: "Soft Girl Edit",
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=700",
        description: "A cosy pastel cardigan that adds a soft touch to your wardrobe."
    },
    {
        id: 5,
        name: "Tailored Executive Blazer",
        brand: "Allen Solly",
        audience: "Women",
        category: "Outerwear",
        aesthetic: "The CEO Edit",
        occasion: "Business Casual",
        price: 1499,
        originalPrice: 2999,
        size: "M",
        colour: "Beige",
        condition: "Like New",
        season: "All Season",
        ageGroup: "Adults",
        badge: "CEO Edit",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700",
        description: "A structured blazer for polished office and smart-casual outfits."
    },
    {
        id: 6,
        name: "Minimal Everyday Sneakers",
        brand: "Adidas",
        audience: "Unisex",
        category: "Footwear",
        aesthetic: "Streetwear",
        occasion: "College Fits",
        price: 1199,
        originalPrice: 2499,
        size: "7",
        colour: "White",
        condition: "Excellent",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Best Seller",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
        description: "Versatile everyday sneakers designed for comfortable styling."
    },
    {
        id: 7,
        name: "Elegant Structured Handbag",
        brand: "Mango",
        audience: "Women",
        category: "Bags",
        aesthetic: "Quiet Luxury",
        occasion: "Date Night",
        price: 999,
        originalPrice: 1999,
        size: "Free Size",
        colour: "Brown",
        condition: "Like New",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Elegant Pick",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
        description: "A structured handbag that complements both casual and elevated outfits."
    },
    {
        id: 8,
        name: "Statement Silver Earrings",
        brand: "Westside",
        audience: "Women",
        category: "Jewellery",
        aesthetic: "Y2K",
        occasion: "Party Nights",
        price: 299,
        originalPrice: 699,
        size: "Free Size",
        colour: "Silver",
        condition: "Excellent",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Trending",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700",
        description: "Modern statement earrings to complete your look."
    },
    {
        id: 9,
        name: "Classic Linen Shirt",
        brand: "Uniqlo",
        audience: "Men",
        category: "Tops",
        aesthetic: "Quiet Luxury",
        occasion: "Business Casual",
        price: 799,
        originalPrice: 1599,
        size: "L",
        colour: "White",
        condition: "Excellent",
        season: "Summer",
        ageGroup: "Adults",
        badge: "Minimal Pick",
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=700",
        description: "A clean linen-style shirt for smart and relaxed everyday outfits."
    },
    {
        id: 10,
        name: "Relaxed Fit Cargo Pants",
        brand: "Nike",
        audience: "Men",
        category: "Bottomwear",
        aesthetic: "Streetwear",
        occasion: "College Fits",
        price: 999,
        originalPrice: 1999,
        size: "L",
        colour: "Green",
        condition: "Like New",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Streetwear Edit",
        image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=700",
        description: "Relaxed cargo styling with practical pockets and a casual silhouette."
    },
    {
        id: 11,
        name: "Floral Summer Midi Dress",
        brand: "Max",
        audience: "Women",
        category: "Dresses",
        aesthetic: "Soft Girl",
        occasion: "Date Night",
        price: 749,
        originalPrice: 1499,
        size: "S",
        colour: "Pink",
        condition: "Excellent",
        season: "Summer",
        ageGroup: "Adults",
        badge: "Summer Pick",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=700",
        description: "A light floral dress for daytime outings and special occasions."
    },
    {
        id: 12,
        name: "Classic Denim Jacket",
        brand: "Levi's",
        audience: "Unisex",
        category: "Outerwear",
        aesthetic: "Y2K",
        occasion: "College Fits",
        price: 1099,
        originalPrice: 2299,
        size: "M",
        colour: "Blue",
        condition: "Good",
        season: "Winter",
        ageGroup: "Adults",
        badge: "Vintage Feel",
        image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=700",
        description: "A versatile denim layer that works across seasons."
    },
    {
        id: 13,
        name: "Kids Casual Cotton Outfit",
        brand: "Max",
        audience: "Kids",
        category: "Kids Clothing",
        aesthetic: "Casual Chic",
        occasion: "Everyday",
        price: 399,
        originalPrice: 799,
        size: "6-7Y",
        colour: "Yellow",
        condition: "Excellent",
        season: "Summer",
        ageGroup: "6-7 Years",
        badge: "Kids Edit",
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=700",
        description: "A comfortable casual outfit for everyday activities."
    },
    {
        id: 14,
        name: "Baby Soft Cotton Romper",
        brand: "H&M",
        audience: "Babies",
        category: "Baby Clothing",
        aesthetic: "Everyday",
        occasion: "Everyday",
        price: 249,
        originalPrice: 499,
        size: "6-12M",
        colour: "Cream",
        condition: "Excellent",
        season: "All Season",
        ageGroup: "6-12 Months",
        badge: "Baby Edit",
        image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=700",
        description: "A soft and comfortable romper for little ones."
    },
    {
        id: 15,
        name: "Classic Running Shoes",
        brand: "Puma",
        audience: "Men",
        category: "Footwear",
        aesthetic: "Streetwear",
        occasion: "Everyday",
        price: 1399,
        originalPrice: 2799,
        size: "9",
        colour: "Black",
        condition: "Good",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Activewear",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
        description: "Sporty everyday footwear with a versatile athletic look."
    },
    {
        id: 16,
        name: "Minimal Gold Pendant Necklace",
        brand: "Westside",
        audience: "Women",
        category: "Jewellery",
        aesthetic: "Quiet Luxury",
        occasion: "Date Night",
        price: 349,
        originalPrice: 799,
        size: "Free Size",
        colour: "Gold",
        condition: "Like New",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Minimal Pick",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700",
        description: "A delicate necklace for understated everyday elegance."
    },
    {
        id: 17,
        name: "Y2K Inspired Denim Skirt",
        brand: "Zara",
        audience: "Women",
        category: "Bottomwear",
        aesthetic: "Y2K",
        occasion: "Party Nights",
        price: 649,
        originalPrice: 1299,
        size: "28",
        colour: "Blue",
        condition: "Excellent",
        season: "Summer",
        ageGroup: "Adults",
        badge: "Y2K Edit",
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=700",
        description: "A retro-inspired denim piece for trend-led styling."
    },
    {
        id: 18,
        name: "Elegant Formal Trousers",
        brand: "Allen Solly",
        audience: "Men",
        category: "Bottomwear",
        aesthetic: "The CEO Edit",
        occasion: "Business Casual",
        price: 899,
        originalPrice: 1799,
        size: "32",
        colour: "Black",
        condition: "Like New",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Executive Chic",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700",
        description: "Tailored trousers for a clean and sophisticated appearance."
    },
    {
        id: 19,
        name: "Pastel Coquette Skirt",
        brand: "Forever 21",
        audience: "Women",
        category: "Bottomwear",
        aesthetic: "Soft Girl",
        occasion: "Birthday Edit",
        price: 599,
        originalPrice: 1199,
        size: "S",
        colour: "Lavender",
        condition: "Excellent",
        season: "Summer",
        ageGroup: "Adults",
        badge: "Coquette Edit",
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=700",
        description: "A feminine pastel skirt for playful and romantic outfits."
    },
    {
        id: 20,
        name: "Party Ready Sequin Top",
        brand: "Mango",
        audience: "Women",
        category: "Tops",
        aesthetic: "Party Nights",
        occasion: "Birthday Edit",
        price: 799,
        originalPrice: 1599,
        size: "M",
        colour: "Silver",
        condition: "Like New",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Party Edit",
        image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=700",
        description: "A tasteful statement top for birthdays and evening celebrations."
    },
    {
        id: 21,
        name: "Everyday Canvas Tote Bag",
        brand: "Uniqlo",
        audience: "Unisex",
        category: "Bags",
        aesthetic: "College Fits",
        occasion: "Everyday",
        price: 299,
        originalPrice: 599,
        size: "Free Size",
        colour: "Cream",
        condition: "Excellent",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Everyday Essential",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=700",
        description: "A practical tote bag for campus, shopping and everyday use."
    },
    {
        id: 22,
        name: "Minimal Classic Wrist Watch",
        brand: "Fossil",
        audience: "Unisex",
        category: "Watches",
        aesthetic: "Quiet Luxury",
        occasion: "Business Casual",
        price: 1799,
        originalPrice: 3499,
        size: "Free Size",
        colour: "Brown",
        condition: "Excellent",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Classic Pick",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700",
        description: "A timeless accessory with a refined everyday look."
    },
    {
        id: 23,
        name: "Everyday Makeup Essentials",
        brand: "Maybelline",
        audience: "Women",
        category: "Beauty",
        aesthetic: "Everyday",
        occasion: "Everyday",
        price: 399,
        originalPrice: 799,
        size: "Standard",
        colour: "Mixed",
        condition: "New",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Beauty Edit",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700",
        description: "A beauty edit featuring new, unused makeup essentials."
    },
    {
        id: 24,
        name: "Fresh Floral Fragrance",
        brand: "Westside",
        audience: "Unisex",
        category: "Perfumes",
        aesthetic: "Quiet Luxury",
        occasion: "Date Night",
        price: 699,
        originalPrice: 1299,
        size: "Standard",
        colour: "Clear",
        condition: "New",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Fragrance Edit",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=700",
        description: "A fresh floral fragrance in a clean, elegant presentation."
    },
    {
        id: 25,
        name: "Elegant Wedding Guest Dress",
        brand: "Mango",
        audience: "Women",
        category: "Dresses",
        aesthetic: "Wedding Guest",
        occasion: "Wedding",
        price: 1599,
        originalPrice: 3299,
        size: "M",
        colour: "Green",
        condition: "Like New",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Occasionwear",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700",
        description: "An elegant outfit for weddings and special celebrations."
    },
    {
        id: 26,
        name: "Smart Casual Waistcoat",
        brand: "Zara",
        audience: "Women",
        category: "Outerwear",
        aesthetic: "The CEO Edit",
        occasion: "Business Casual",
        price: 899,
        originalPrice: 1899,
        size: "S",
        colour: "Beige",
        condition: "Excellent",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Executive Edit",
        image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=700",
        description: "A tailored waistcoat for polished smart-casual styling."
    },
    {
        id: 27,
        name: "Classic Leather-look Belt",
        brand: "H&M",
        audience: "Unisex",
        category: "Accessories",
        aesthetic: "Quiet Luxury",
        occasion: "Everyday",
        price: 249,
        originalPrice: 499,
        size: "Free Size",
        colour: "Brown",
        condition: "Excellent",
        season: "All Season",
        ageGroup: "Adults",
        badge: "Accessory Pick",
        image: "https://images.unsplash.com/photo-1624222247344-550fb8dbe8f3?w=700",
        description: "A simple belt to finish everyday and formal outfits."
    },
    {
        id: 28,
        name: "Relaxed Everyday Hoodie",
        brand: "Nike",
        audience: "Men",
        category: "Tops",
        aesthetic: "Streetwear",
        occasion: "College Fits",
        price: 999,
        originalPrice: 1999,
        size: "L",
        colour: "Grey",
        condition: "Like New",
        season: "Winter",
        ageGroup: "Adults",
        badge: "Streetwear Pick",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700",
        description: "A relaxed hoodie for comfortable everyday streetwear."
    },
    {
        id: 29,
        name: "Kids Party Occasion Outfit",
        brand: "Max",
        audience: "Kids",
        category: "Kids Clothing",
        aesthetic: "Party Nights",
        occasion: "Birthday Edit",
        price: 549,
        originalPrice: 1099,
        size: "8-9Y",
        colour: "Pink",
        condition: "Like New",
        season: "All Season",
        ageGroup: "8-9 Years",
        badge: "Kids Occasion",
        image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=700",
        description: "A special outfit for celebrations and birthday occasions."
    },
    {
        id: 30,
        name: "Minimal Everyday Sunglasses",
        brand: "Ray-Ban",
        audience: "Unisex",
        category: "Accessories",
        aesthetic: "Y2K",
        occasion: "Everyday",
        price: 899,
        originalPrice: 1799,
        size: "Free Size",
        colour: "Black",
        condition: "Excellent",
        season: "Summer",
        ageGroup: "Adults",
        badge: "Trend Pick",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
        description: "A versatile pair of sunglasses for a stylish everyday finish."
    }
];


/* =========================================
   2. APPLICATION STATE
========================================= */

const STORAGE_KEYS = {
    cart: "rewear_cart",
    wishlist: "rewear_wishlist"
};

function loadStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        return fallback;
    }
}

const state = {
    cart: loadStorage(STORAGE_KEYS.cart, []),
    wishlist: loadStorage(STORAGE_KEYS.wishlist, []),
    filteredProducts: [...products],
    currentPage: 1,
    productsPerPage: 9,
    activeQuickFilter: "All",
    filters: {
        audience: "",
        category: "",
        brand: "",
        size: "",
        colour: "",
        condition: "",
        season: "",
        age: "",
        minPrice: "",
        maxPrice: ""
    },
    searchTerm: ""
};


/* =========================================
   3. DOM HELPERS
========================================= */

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function saveStorage() {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(state.wishlist));
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function formatPrice(price) {
    return "₹" + Number(price).toLocaleString("en-IN");
}

function findProduct(id) {
    return products.find(product => product.id === Number(id));
}


/* =========================================
   4. TOAST NOTIFICATIONS
========================================= */

function showToast(message) {
    const container = $("#toastContainer");

    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}


/* =========================================
   5. PRODUCT FILTER OPTIONS
========================================= */

function populateFilterOptions() {
    const mappings = [
        ["#categoryFilter", "category", "All Categories"],
        ["#brandFilter", "brand", "All Brands"],
        ["#sizeFilter", "size", "All Sizes"],
        ["#colourFilter", "colour", "All Colours"],
        ["#conditionFilter", "condition", "All Conditions"],
        ["#seasonFilter", "season", "All Seasons"],
        ["#ageFilter", "ageGroup", "All Age Groups"]
    ];

    mappings.forEach(([selector, property, placeholder]) => {
        const select = $(selector);
        if (!select) return;

        const previousValue = select.value;

        const values = [...new Set(
            products.map(product => product[property]).filter(Boolean)
        )].sort();

        select.innerHTML = `<option value="">${placeholder}</option>`;

        values.forEach(value => {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = value;
            select.appendChild(option);
        });

        if (values.includes(previousValue)) {
            select.value = previousValue;
        }
    });
}


/* =========================================
   6. PRODUCT CARD RENDERING
========================================= */

function renderProducts() {
    const grid = $("#productGrid");
    const noProducts = $("#noProductsMessage");

    if (!grid) return;

    const start = (state.currentPage - 1) * state.productsPerPage;
    const end = start + state.productsPerPage;

    const visibleProducts = state.filteredProducts.slice(start, end);

    grid.innerHTML = visibleProducts.map(product => {
        const isWishlisted = state.wishlist.includes(product.id);

        const badgeClass = product.badge?.toLowerCase().includes("new")
            ? "new"
            : product.badge?.toLowerCase().includes("sale")
                ? "sale"
                : "";

        return `
            <article class="product-card" data-product-id="${product.id}">

                <div class="product-image" data-action="view" data-id="${product.id}">

                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy"
                        onerror="this.src='https://placehold.co/600x800/f0eafa/49345f?text=ReWear'"
                    >

                    ${product.badge ? `
                        <span class="product-badge ${badgeClass}">
                            ${escapeHTML(product.badge)}
                        </span>
                    ` : ""}

                    <button
                        class="wishlist-toggle ${isWishlisted ? "active" : ""}"
                        data-action="wishlist"
                        data-id="${product.id}"
                        aria-label="Add to wishlist"
                        type="button"
                    >
                        ${isWishlisted ? "♥" : "♡"}
                    </button>
                </div>

                <div class="product-info">

                    <div class="product-brand">
                        ${escapeHTML(product.brand)}
                    </div>

                    <button
                        class="product-name"
                        data-action="view"
                        data-id="${product.id}"
                        type="button"
                    >
                        ${escapeHTML(product.name)}
                    </button>

                    <div class="product-meta">
                        <span>${escapeHTML(product.size)}</span>
                        <span>•</span>
                        <span>${escapeHTML(product.colour)}</span>
                        <span class="product-condition">
                            ${escapeHTML(product.condition)}
                        </span>
                    </div>

                    <div class="product-price">
                        ${formatPrice(product.price)}
                        <span class="product-old-price">
                            ${formatPrice(product.originalPrice)}
                        </span>
                    </div>

                    <div class="product-actions">
                        <button
                            class="add-to-bag-btn"
                            data-action="add"
                            data-id="${product.id}"
                            type="button"
                        >
                            Add to Bag
                        </button>

                        <button
                            class="view-product-btn"
                            data-action="view"
                            data-id="${product.id}"
                            type="button"
                            aria-label="View product"
                        >
                            ↗
                        </button>
                    </div>

                </div>
            </article>
        `;
    }).join("");

    if (noProducts) {
        noProducts.hidden = state.filteredProducts.length !== 0;
    }

    const count = $("#productCount");
    if (count) {
        count.textContent = state.filteredProducts.length;
    }

    renderPagination();
}


/* =========================================
   7. PAGINATION
========================================= */

function renderPagination() {
    const pagination = $("#pagination");
    if (!pagination) return;

    const totalPages = Math.ceil(
        state.filteredProducts.length / state.productsPerPage
    );

    if (totalPages <= 1) {
        pagination.innerHTML = "";
        return;
    }

    let html = "";

    html += `
        <button
            type="button"
            data-page="${state.currentPage - 1}"
            ${state.currentPage === 1 ? "disabled" : ""}
        >
            ‹
        </button>
    `;

    for (let page = 1; page <= totalPages; page++) {
        html += `
            <button
                type="button"
                class="${page === state.currentPage ? "active" : ""}"
                data-page="${page}"
            >
                ${page}
            </button>
        `;
    }

    html += `
        <button
            type="button"
            data-page="${state.currentPage + 1}"
            ${state.currentPage === totalPages ? "disabled" : ""}
        >
            ›
        </button>
    `;

    pagination.innerHTML = html;
}


/* =========================================
   8. FILTER ENGINE
========================================= */

function applyFilters() {
    const f = state.filters;

    let result = [...products];

    if (f.audience) {
        result = result.filter(product =>
            product.audience === f.audience ||
            product.audience === "Unisex"
        );
    }

    if (f.category) {
        result = result.filter(product =>
            product.category.toLowerCase() === f.category.toLowerCase()
        );
    }

    if (f.brand) {
        result = result.filter(product => product.brand === f.brand);
    }

    if (f.size) {
        result = result.filter(product => product.size === f.size);
    }

    if (f.colour) {
        result = result.filter(product =>
            product.colour.toLowerCase() === f.colour.toLowerCase()
        );
    }

    if (f.condition) {
        result = result.filter(product =>
            product.condition === f.condition
        );
    }

    if (f.season) {
        result = result.filter(product =>
            product.season === f.season
        );
    }

    if (f.age) {
        result = result.filter(product =>
            product.ageGroup === f.age
        );
    }

    if (f.minPrice !== "") {
        result = result.filter(product =>
            product.price >= Number(f.minPrice)
        );
    }

    if (f.maxPrice !== "") {
        result = result.filter(product =>
            product.price <= Number(f.maxPrice)
        );
    }

    if (state.searchTerm) {
        const search = state.searchTerm.toLowerCase();

        result = result.filter(product => {
            const searchableText = [
                product.name,
                product.brand,
                product.category,
                product.audience,
                product.aesthetic,
                product.occasion,
                product.colour
            ].join(" ").toLowerCase();

            return searchableText.includes(search);
        });
    }

    if (state.activeQuickFilter !== "All") {
        const quick = state.activeQuickFilter.toLowerCase();

        result = result.filter(product => {
            const aesthetic = product.aesthetic.toLowerCase();
            const occasion = product.occasion.toLowerCase();
            const category = product.category.toLowerCase();

            return aesthetic === quick ||
                occasion === quick ||
                category === quick ||
                product.name.toLowerCase().includes(quick);
        });
    }

    const sort = $("#sortFilter")?.value || "featured";

    switch (sort) {
        case "price-low":
            result.sort((a, b) => a.price - b.price);
            break;

        case "price-high":
            result.sort((a, b) => b.price - a.price);
            break;

        case "name":
            result.sort((a, b) => a.name.localeCompare(b.name));
            break;

        case "discount":
            result.sort((a, b) =>
                (b.originalPrice - b.price) - (a.originalPrice - a.price)
            );
            break;

        default:
            result.sort((a, b) => a.id - b.id);
    }

    state.filteredProducts = result;
    state.currentPage = 1;

    renderProducts();
    updateCollectionHeading();
}


function updateCollectionHeading() {
    const heading = $("#activeCollection");
    if (!heading) return;

    if (state.searchTerm) {
        heading.textContent = `Search results for "${state.searchTerm}"`;
    } else if (state.activeQuickFilter !== "All") {
        heading.textContent = state.activeQuickFilter;
    } else {
        heading.textContent = "All Fashion Finds";
    }
}


/* =========================================
   9. READ FILTER VALUES
========================================= */

function readFilterValues() {
    state.filters.audience = $("#audienceFilter")?.value || "";
    state.filters.category = $("#categoryFilter")?.value || "";
    state.filters.brand = $("#brandFilter")?.value || "";
    state.filters.size = $("#sizeFilter")?.value || "";
    state.filters.colour = $("#colourFilter")?.value || "";
    state.filters.condition = $("#conditionFilter")?.value || "";
    state.filters.season = $("#seasonFilter")?.value || "";
    state.filters.age = $("#ageFilter")?.value || "";
    state.filters.minPrice = $("#minPrice")?.value || "";
    state.filters.maxPrice = $("#maxPrice")?.value || "";
}


function clearFilters() {
    Object.keys(state.filters).forEach(key => {
        state.filters[key] = "";
    });

    [
        "#audienceFilter",
        "#categoryFilter",
        "#brandFilter",
        "#sizeFilter",
        "#colourFilter",
        "#conditionFilter",
        "#seasonFilter",
        "#ageFilter",
        "#minPrice",
        "#maxPrice"
    ].forEach(selector => {
        const element = $(selector);
        if (element) element.value = "";
    });

    const sort = $("#sortFilter");
    if (sort) sort.value = "featured";

    state.searchTerm = "";
    state.activeQuickFilter = "All";

    const search = $("#productSearch");
    if (search) search.value = "";

    $$(".quick-filter, .quick-category").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.quick === "All"
        );
    });

    applyFilters();
}


/* =========================================
   10. QUICK FILTERS
========================================= */

function setQuickFilter(value) {
    state.activeQuickFilter = value || "All";

    $$(".quick-filter, .quick-category").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.quick === state.activeQuickFilter
        );
    });

    const heading = $("#activeCollection");
    if (heading) {
        heading.textContent = state.activeQuickFilter === "All"
            ? "All Fashion Finds"
            : state.activeQuickFilter;
    }

    applyFilters();
    scrollToShop();
}


/* =========================================
   11. SEARCH
========================================= */

function setupSearch() {
    const form = $("#searchForm");
    const input = $("#productSearch");

    if (!form || !input) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        state.searchTerm = input.value.trim();
        state.activeQuickFilter = "All";

        applyFilters();
        scrollToShop();
    });

    input.addEventListener("input", () => {
        if (!input.value.trim()) {
            state.searchTerm = "";
            applyFilters();
        }
    });
}


/* =========================================
   12. WISHLIST
========================================= */

function toggleWishlist(id) {
    id = Number(id);

    const index = state.wishlist.indexOf(id);

    if (index === -1) {
        state.wishlist.push(id);
        showToast("Added to your wishlist ♡");
    } else {
        state.wishlist.splice(index, 1);
        showToast("Removed from wishlist");
    }

    saveStorage();
    updateHeaderCounts();
    renderProducts();
}


function showWishlist() {
    if (state.wishlist.length === 0) {
        showToast("Your wishlist is waiting for some love ♡");
        return;
    }

    const wishlistProducts = state.wishlist
        .map(findProduct)
        .filter(Boolean);

    openModal(`
        <h2>Your Wishlist ♡</h2>
        <p>Your favourite fashion finds, all in one place.</p>

        <div class="wishlist-modal-list">
            ${wishlistProducts.map(product => `
                <div class="cart-item">
                    <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">
                    <div>
                        <h4>${escapeHTML(product.name)}</h4>
                        <p>${formatPrice(product.price)}</p>
                    </div>
                    <button
                        class="secondary-btn"
                        data-action="add"
                        data-id="${product.id}"
                        type="button"
                    >
                        Add
                    </button>
                </div>
            `).join("")}
        </div>
    `);
}


/* =========================================
   13. SHOPPING BAG
========================================= */

function addToCart(id) {
    const product = findProduct(id);

    if (!product) return;

    const existing = state.cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity += 1;
    } else {
        state.cart.push({
            id: product.id,
            quantity: 1
        });
    }

    saveStorage();
    updateHeaderCounts();
    showToast(`${product.name} added to your bag!`);
}


function removeFromCart(id) {
    state.cart = state.cart.filter(item => item.id !== Number(id));

    saveStorage();
    updateHeaderCounts();
    renderCart();
}


function updateCartQuantity(id, change) {
    const item = state.cart.find(item => item.id === Number(id));

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    saveStorage();
    updateHeaderCounts();
    renderCart();
}


function getCartTotal() {
    return state.cart.reduce((total, item) => {
        const product = findProduct(item.id);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);
}


function renderCart() {
    const cartProducts = state.cart
        .map(item => ({
            ...item,
            product: findProduct(item.id)
        }))
        .filter(item => item.product);

    if (cartProducts.length === 0) {
        openModal(`
            <div style="text-align:center;padding:35px 10px">
                <h2>Your bag is empty</h2>
                <p>Looks like you haven't found your next favourite yet.</p>
                <button class="primary-btn" data-action="close-modal" type="button">
                    Continue Shopping
                </button>
            </div>
        `);
        return;
    }

    const itemsHTML = cartProducts.map(item => `
        <div class="cart-item">
            <img
                src="${escapeHTML(item.product.image)}"
                alt="${escapeHTML(item.product.name)}"
            >

            <div>
                <h4>${escapeHTML(item.product.name)}</h4>
                <p>${formatPrice(item.product.price)}</p>

                <div style="display:flex;align-items:center;gap:10px;margin-top:8px">
                    <button
                        class="secondary-btn"
                        style="min-height:25px;padding:2px 9px"
                        data-action="decrease"
                        data-id="${item.id}"
                        type="button"
                    >−</button>

                    <span>${item.quantity}</span>

                    <button
                        class="secondary-btn"
                        style="min-height:25px;padding:2px 9px"
                        data-action="increase"
                        data-id="${item.id}"
                        type="button"
                    >+</button>
                </div>
            </div>

            <button
                class="modal-close"
                style="position:static"
                data-action="remove-cart"
                data-id="${item.id}"
                type="button"
                aria-label="Remove item"
            >×</button>
        </div>
    `).join("");

    openModal(`
        <h2>Your Shopping Bag</h2>
        <p>Take another look at your favourite finds.</p>

        <div class="cart-list">
            ${itemsHTML}
        </div>

        <div class="cart-summary">
            <p>Subtotal</p>
            <strong>${formatPrice(getCartTotal())}</strong>
            <p style="margin-top:8px;font-size:0.72rem">
                Delivery charges, if any, will be calculated separately.
            </p>

            <button
                class="primary-btn"
                style="width:100%;margin-top:18px"
                data-action="checkout"
                type="button"
            >
                Continue to Checkout
            </button>
        </div>
    `);
}


function checkout() {
    if (state.cart.length === 0) {
        showToast("Your bag is empty.");
        return;
    }

    const total = getCartTotal();

    openModal(`
        <div style="text-align:center;padding:20px 5px">
            <h2>You're almost there!</h2>
            <p>Your demo order total is <strong>${formatPrice(total)}</strong>.</p>
            <p style="margin-top:12px">
                This is a presentation demo. Real payments and order processing
                have not been connected.
            </p>

            <button
                class="primary-btn"
                style="margin-top:22px"
                data-action="demo-order"
                type="button"
            >
                Place Demo Order
            </button>
        </div>
    `);
}


function completeDemoOrder() {
    state.cart = [];
    saveStorage();
    updateHeaderCounts();
    closeModal();
    showToast("Demo order completed successfully! Thank you for choosing ReWear.");
}


/* =========================================
   14. PRODUCT DETAILS MODAL
========================================= */

function showProductDetails(id) {
    const product = findProduct(id);
    if (!product) return;

    const isWishlisted = state.wishlist.includes(product.id);

    openModal(`
        <div class="modal-product">

            <img
                src="${escapeHTML(product.image)}"
                alt="${escapeHTML(product.name)}"
            >

            <div>
                <span class="eyebrow">${escapeHTML(product.brand)}</span>

                <h2>${escapeHTML(product.name)}</h2>

                <div class="product-price">
                    ${formatPrice(product.price)}
                    <span class="product-old-price">
                        ${formatPrice(product.originalPrice)}
                    </span>
                </div>

                <p style="margin-top:16px">
                    ${escapeHTML(product.description)}
                </p>

                <div style="margin-top:18px;display:grid;gap:9px;font-size:0.8rem">
                    <p><strong>Department:</strong> ${escapeHTML(product.audience)}</p>
                    <p><strong>Category:</strong> ${escapeHTML(product.category)}</p>
                    <p><strong>Size:</strong> ${escapeHTML(product.size)}</p>
                    <p><strong>Colour:</strong> ${escapeHTML(product.colour)}</p>
                    <p><strong>Condition:</strong> ${escapeHTML(product.condition)}</p>
                    <p><strong>Season:</strong> ${escapeHTML(product.season)}</p>
                </div>

                <div class="modal-actions">
                    <button
                        class="primary-btn"
                        data-action="add"
                        data-id="${product.id}"
                        type="button"
                    >
                        Add to Bag
                    </button>

                    <button
                        class="secondary-btn"
                        data-action="wishlist"
                        data-id="${product.id}"
                        type="button"
                    >
                        ${isWishlisted ? "♥ Wishlisted" : "♡ Wishlist"}
                    </button>
                </div>
            </div>

        </div>
    `);
}


/* =========================================
   15. MODAL CONTROLS
========================================= */

function openModal(content) {
    const container = $("#modalContainer");
    if (!container) return;

    container.innerHTML = `
        <div class="modal-overlay" data-action="overlay-close">
            <div class="modal" role="dialog" aria-modal="true">
                <button
                    class="modal-close"
                    data-action="close-modal"
                    type="button"
                    aria-label="Close"
                >×</button>

                <div class="modal-content">
                    ${content}
                </div>
            </div>
        </div>
    `;

    document.body.classList.add("modal-open");
}


function closeModal() {
    const container = $("#modalContainer");
    if (container) container.innerHTML = "";

    document.body.classList.remove("modal-open");
}


/* =========================================
   16. HEADER COUNTS
========================================= */

function updateHeaderCounts() {
    const cartCount = state.cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const wishlistCount = state.wishlist.length;

    const cartBadge = $("#cartCount");
    const wishlistBadge = $("#wishlistCount");

    if (cartBadge) cartBadge.textContent = cartCount;
    if (wishlistBadge) wishlistBadge.textContent = wishlistCount;
}


/* =========================================
   17. DEPARTMENT NAVIGATION
========================================= */

function filterByAudience(audience) {
    const allowedAudiences = [
        "Women", "Men", "Kids", "Babies", "Unisex"
    ];

    if (!allowedAudiences.includes(audience)) return;

    clearFilters();

    state.filters.audience = audience;
    readFilterValues();

    const select = $("#audienceFilter");
    if (select) select.value = audience;

    applyFilters();

    const heading = $("#activeCollection");
    if (heading) heading.textContent = `${audience}'s Collection`;

    scrollToShop();
}


function filterByDepartment(department) {
    const categoryMap = {
        "Footwear": "Footwear",
        "Bags": "Bags",
        "Bags & Accessories": "Bags",
        "Accessories": "Accessories",
        "Jewellery": "Jewellery",
        "Beauty": "Beauty",
        "Beauty & Makeup": "Beauty",
        "Perfumes": "Perfumes",
        "Perfumes & Fragrances": "Perfumes",
        "Watches": "Watches",
        "Lifestyle": "Accessories",
        "Lifestyle & Personal Accessories": "Accessories"
    };

    const category = categoryMap[department];

    if (!category) {
        showToast(`${department} collection selected`);
        return;
    }

    clearFilters();

    state.filters.category = category;

    const select = $("#categoryFilter");
    if (select) select.value = category;

    applyFilters();

    const heading = $("#activeCollection");
    if (heading) heading.textContent = department;

    scrollToShop();
}


/* =========================================
   18. SELL WITH US
========================================= */

function openSellerForm() {
    openModal(`
        <h2>Sell with ReWear</h2>
        <p>Give your pre-loved fashion a new home.</p>

        <form id="sellerForm">

            <label for="sellerName">Your Name</label>
            <input id="sellerName" name="name" required placeholder="Enter your name">

            <label for="sellerEmail">Email Address</label>
            <input id="sellerEmail" name="email" type="email" required placeholder="Enter your email">

            <label for="sellerItem">What would you like to sell?</label>
            <select id="sellerItem" name="item" required>
                <option value="">Select a category</option>
                <option>Clothing</option>
                <option>Footwear</option>
                <option>Bags & Accessories</option>
                <option>Jewellery</option>
                <option>Beauty & Lifestyle</option>
            </select>

            <label for="sellerDescription">Tell us about your item</label>
            <textarea id="sellerDescription" name="description" rows="3" required placeholder="Brand, size, condition and other details"></textarea>

            <button class="primary-btn" type="submit" style="width:100%">
                Submit Seller Interest
            </button>

        </form>

        <p style="font-size:0.7rem;margin-top:12px">
            Demo submission only. Seller accounts and listing uploads
            will require backend integration.
        </p>
    `);
}


/* =========================================
   19. NEWSLETTER
========================================= */

function setupNewsletter() {
    const form = $("#newsletterForm");
    const email = $("#newsletterEmail");

    if (!form || !email) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const value = email.value.trim();

        if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            showToast("Please enter a valid email address.");
            return;
        }

        showToast("Thanks for joining the ReWear community! ♡");
        form.reset();
    });
}


/* =========================================
   20. MOBILE NAVIGATION
========================================= */

function setupMobileNavigation() {
    const toggle = $("#menuToggle");
    const nav = $(".main-nav");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
        nav.classList.toggle("active");
        document.body.classList.toggle("menu-open", nav.classList.contains("active"));

        toggle.setAttribute(
            "aria-expanded",
            nav.classList.contains("active")
        );
    });

    $$(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            if (window.innerWidth <= 760) {
                const menu = link.nextElementSibling;

                if (menu?.classList.contains("mega-menu")) {
                    const isOpen = menu.style.display === "grid";
                    menu.style.display = isOpen ? "none" : "grid";
                } else {
                    nav.classList.remove("active");
                    document.body.classList.remove("menu-open");
                }
            }
        });
    });
}


/* =========================================
   21. MOBILE FILTER DRAWER
========================================= */

function setupMobileFilters() {
    const filterButton = $("#mobileFilterBtn");
    const sidebar = $("#filterSidebar");

    if (!filterButton || !sidebar) return;

    filterButton.addEventListener("click", () => {
        sidebar.classList.toggle("active");
    });

    const applyButton = $("#applyFilters");

    if (applyButton) {
        applyButton.addEventListener("click", () => {
            readFilterValues();
            applyFilters();
            sidebar.classList.remove("active");
        });
    }
}


/* =========================================
   22. SCROLL HELPERS
========================================= */

function scrollToShop() {
    $("#shop")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* =========================================
   23. GENERAL CLICK HANDLING
========================================= */

function setupClickEvents() {
    document.addEventListener("click", event => {

        const actionElement = event.target.closest("[data-action]");

        if (actionElement) {
            const action = actionElement.dataset.action;
            const id = actionElement.dataset.id;

            switch (action) {
                case "view":
                    showProductDetails(id);
                    return;

                case "wishlist":
                    toggleWishlist(id);
                    return;

                case "add":
                    addToCart(id);
                    return;

                case "increase":
                    updateCartQuantity(id, 1);
                    return;

                case "decrease":
                    updateCartQuantity(id, -1);
                    return;

                case "remove-cart":
                    removeFromCart(id);
                    return;

                case "checkout":
                    checkout();
                    return;

                case "demo-order":
                    completeDemoOrder();
                    return;

                case "close-modal":
                    closeModal();
                    return;

                case "overlay-close":
                    if (event.target === actionElement) {
                        closeModal();
                    }
                    return;
            }
        }

        const pageButton = event.target.closest("[data-page]");

        if (pageButton) {
            const page = Number(pageButton.dataset.page);

            const totalPages = Math.ceil(
                state.filteredProducts.length / state.productsPerPage
            );

            if (page >= 1 && page <= totalPages) {
                state.currentPage = page;
                renderProducts();
                scrollToShop();
            }

            return;
        }

        const quickButton = event.target.closest("[data-quick]");

        if (quickButton) {
            setQuickFilter(quickButton.dataset.quick);
            return;
        }

        const audienceButton = event.target.closest("[data-audience]");

        if (audienceButton) {
            filterByAudience(audienceButton.dataset.audience);
            return;
        }

        const departmentButton = event.target.closest("[data-department]");

        if (departmentButton) {
            filterByDepartment(departmentButton.dataset.department);
            return;
        }

        const categoryButton = event.target.closest("[data-category]");

        if (categoryButton) {
            const category = categoryButton.dataset.category;

            clearFilters();

            state.filters.category = category;

            const select = $("#categoryFilter");
            if (select) select.value = category;

            applyFilters();
            scrollToShop();
            return;
        }

        if (event.target.closest("#heroShopBtn, #editorialShopBtn")) {
            scrollToShop();
            return;
        }

        if (event.target.closest("#heroSellBtn, #sellBannerBtn, #footerSell")) {
            $("#sell")?.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
            return;
        }

        if (event.target.closest("#loginBtn, #footerAccount")) {
            openModal(`
                <h2>Welcome to ReWear</h2>
                <p>We're building a community where fashion gets a second life.</p>
                <p style="margin-top:12px">
                    Account registration and secure login will be connected
                    through the backend in a later development step.
                </p>
                <button class="primary-btn" data-action="close-modal" type="button" style="margin-top:20px">
                    Continue Exploring
                </button>
            `);
            return;
        }

        if (event.target.closest("#wishlistBtn, #footerWishlist")) {
            showWishlist();
            return;
        }

        if (event.target.closest("#cartBtn, #footerBag")) {
            renderCart();
            return;
        }

        if (event.target.closest("#clearFilters, #emptyClearBtn")) {
            clearFilters();
            return;
        }

        if (event.target.closest("#footerContact")) {
            showToast("Contact support details can be added here.");
            return;
        }

        if (event.target.closest("#footerAbout")) {
            showToast("ReWear — Your style. Your story. A second life.");
            return;
        }
    });

    document.addEventListener("submit", event => {
        if (event.target.id === "sellerForm") {
            event.preventDefault();

            const formData = new FormData(event.target);
            const name = formData.get("name");

            closeModal();
            showToast(`Thank you, ${name}! Your seller interest has been noted in this demo.`);
        }
    });
}


/* =========================================
   24. FILTER AND SORT EVENT LISTENERS
========================================= */

function setupFilterEvents() {
    const filterIds = [
        "#audienceFilter",
        "#categoryFilter",
        "#brandFilter",
        "#sizeFilter",
        "#colourFilter",
        "#conditionFilter",
        "#seasonFilter",
        "#ageFilter",
        "#minPrice",
        "#maxPrice"
    ];

    filterIds.forEach(selector => {
        const element = $(selector);
        if (!element) return;

        element.addEventListener("change", () => {
            readFilterValues();
            applyFilters();
        });
    });

    const sort = $("#sortFilter");

    if (sort) {
        sort.addEventListener("change", () => {
            applyFilters();
        });
    }
}


/* =========================================
   25. INITIALISE APPLICATION
========================================= */

function initialiseReWear() {
    populateFilterOptions();

    setupSearch();
    setupNewsletter();
    setupMobileNavigation();
    setupMobileFilters();
    setupFilterEvents();
    setupClickEvents();

    updateHeaderCounts();

    applyFilters();

    console.log("ReWear marketplace initialised successfully.");
}


/* =========================================
   26. START APPLICATION
========================================= */

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialiseReWear);
} else {
    initialiseReWear();
}
