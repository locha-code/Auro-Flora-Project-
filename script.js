const WHATSAPP_NUMBER = "94786780000";

const creations = [
  { id: 1,  image: "images/item-1.webp",  category: "combos",   label: "Cake + Flowers",    price: "Rs. 5,500", title: "Signature Rose Bouquet & Birthday Cake Set" },
  { id: 2,  image: "images/item-2.webp",  category: "combos",   label: "Cake + Flowers",    price: "Rs. 7,800", title: "Floral Elegance Cake & Bouquet Combo" },
  { id: 3,  image: "images/item-3.webp",  category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 8,500", title: "Pink & Red Mix Fresh Bloom Wrap" },
  { id: 4,  image: "images/item-4.webp",  category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 3,000", title: "Royal Maroon & White Rose Bouquet" },
  { id: 5,  image: "images/item-5.webp",  category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 6,000", title: "Purple & White Basket Floral Arrangement" },
  { id: 6,  image: "images/item-6.webp",  category: "gifts",    label: "Graduation & Gift", price: "Rs. 4,500 (Each)", title: "Luxury Gift Box with Fresh White Roses" },
  { id: 7,  image: "images/item-7.webp",  category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 3,000", title: "Classic Purple Wrap Mixed Bouquet" },
  { id: 8,  image: "images/item-8.webp",  category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 3,500", title: "Pastel Pink Lily & Rose Bouquet" },
  { id: 9,  image: "images/item-9.webp",  category: "combos",   label: "Cake + Flowers",    price: "Rs. 5,000", title: "Rose Gold Wrap Bouquet & Gift Set" },
  { id: 10, image: "images/item-10.webp", category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 3,800", title: "Pink Daisy & Chrysanthemum Basket" },
  { id: 11, image: "images/item-11.webp", category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 3,800", title: "Velvet Wrap Celebration Bouquet" },
  { id: 12, image: "images/item-12.webp", category: "combos",   label: "Cake + Flowers",    price: "Rs. 12,500", title: "Anniversary Surprise Flower & Cake Set" },
  { id: 13, image: "images/item-13.webp", category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 20,000", title: "Vibrant Mixed Chrysanthemum Wrap" },
  { id: 14, image: "images/item-14.webp", category: "gifts",    label: "Graduation & Gift", price: "Rs. 2,600", title: "Custom Keepsake Gift Box & Blooms" },
  { id: 15, image: "images/item-15.webp", category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 12,000", title: "Grand Delicate Pink & White Wrap" },
  { id: 16, image: "images/item-16.webp", category: "combos",   label: "Cake + Flowers",    price: "Rs. 13,800", title: "Custom Wording Cake & Fresh Flowers" },
  { id: 17, image: "images/item-17.webp", category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 10,000", title: "Royal Gold & Maroon Wrap Bouquet" },
  { id: 18, image: "images/item-18.webp", category: "gifts",    label: "Graduation & Gift", price: "Rs. 4,000", title: "Graduation Bear & Sunflower Bouquet" }
];

const productGrid = document.getElementById("productGrid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderProducts(filter = "all") {
  productGrid.innerHTML = "";
  const filtered = filter === "all" 
    ? creations 
    : creations.filter(item => item.category === filter);

  filtered.forEach(item => {
    const categoryText = 
      item.category === "bouquets" ? "Fresh Flower Bouquet" :
      item.category === "combos" ? "Cake + Flower Combo" :
      "Graduation Teddy / Gift Box";

    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-img-wrap">
        <span class="cat-badge">${item.label}</span>
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="product-body">
        <div>
          <h3>${item.title}</h3>
          <p style="color: #B10E5E; font-weight: 700; font-size: 1.05rem; margin-bottom: 6px;">${item.price}</p>
</div>
        <button class="btn-card" onclick="openOrderModal('${item.title} - ${item.price}', '${categoryText}')">
          Order / Inquire on WhatsApp
        </button>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.getAttribute("data-filter"));
  });
});

function openOrderModal(designTitle, categoryName) {
  const message = `🌸 *New Inquiry - Aura Flora* 🌸

*Selected Item:* ${designTitle}
*Category:* ${categoryName}

Hi Aura Flora! I would like to know more details and availability for this. Thank you!`;
  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");
}

renderProducts("all");
