const WHATSAPP_NUMBER = "94786780000";

const creations = [
  { id: 1,  image: "images/item-1.webp",  category: "combos",   label: "Cake + Flowers",    price: "Approx. Rs. 5,500", title: "Signature Rose Bouquet & Birthday Cake Set" },
  { id: 2,  image: "images/item-2.webp",  category: "combos",   label: "Cake + Flowers",    price: "Approx. Rs. 6,000", title: "Floral Elegance Cake & Bouquet Combo" },
  { id: 3,  image: "images/item-3.webp",  category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 2,000 (AMF 1)", title: "Pink & Red Mix Fresh Bloom Wrap" },
  { id: 4,  image: "images/item-4.webp",  category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 2,500 (AMF 2)", title: "Royal Maroon & White Rose Bouquet" },
  { id: 5,  image: "images/item-5.webp",  category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 2,700 (AMF 3)", title: "Purple & White Basket Floral Arrangement" },
  { id: 6,  image: "images/item-6.webp",  category: "gifts",    label: "Graduation & Gift", price: "Approx. Rs. 4,500", title: "Luxury Gift Box with Fresh White Roses" },
  { id: 7,  image: "images/item-7.webp",  category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 3,000 (AMF 4)", title: "Classic Purple Wrap Mixed Bouquet" },
  { id: 8,  image: "images/item-8.webp",  category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 3,500 (AMF 5)", title: "Pastel Pink Lily & Rose Bouquet" },
  { id: 9,  image: "images/item-9.webp",  category: "combos",   label: "Cake + Flowers",    price: "Approx. Rs. 5,000", title: "Rose Gold Wrap Bouquet & Gift Set" },
  { id: 10, image: "images/item-10.webp", category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 3,800 (AMF 6)", title: "Pink Daisy & Chrysanthemum Basket" },
  { id: 11, image: "images/item-11.webp", category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 5,000 (AMF 7)", title: "Velvet Wrap Celebration Bouquet" },
  { id: 12, image: "images/item-12.webp", category: "combos",   label: "Cake + Flowers",    price: "Approx. Rs. 6,500", title: "Anniversary Surprise Flower & Cake Set" },
  { id: 13, image: "images/item-13.webp", category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 6,000 (AMF 8)", title: "Vibrant Mixed Chrysanthemum Wrap" },
  { id: 14, image: "images/item-14.webp", category: "gifts",    label: "Graduation & Gift", price: "Approx. Rs. 4,200", title: "Custom Keepsake Gift Box & Blooms" },
  { id: 15, image: "images/item-15.webp", category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 7,500 (AMF 9)", title: "Grand Delicate Pink & White Wrap" },
  { id: 16, image: "images/item-16.webp", category: "combos",   label: "Cake + Flowers",    price: "Approx. Rs. 5,800", title: "Custom Wording Cake & Fresh Flowers" },
  { id: 17, image: "images/item-17.webp", category: "bouquets", label: "Fresh Bouquet",     price: "Rs. 2,000 (AMF 10)", title: "Royal Gold & Maroon Wrap Bouquet" },
  { id: 18, image: "images/item-18.webp", category: "gifts",    label: "Graduation & Gift", price: "Approx. Rs. 4,800", title: "Graduation Bear & Sunflower Bouquet" }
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
          <p class="product-note">Customizable colors, wrapping & message card available.</p>
        </div>
        <button class="btn-card" onclick="openOrderModal('${item.title} - ${item.price}', '${categoryText}')">
          Customize & Inquire on WhatsApp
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

const orderModal = document.getElementById("orderModal");

function openOrderModal(designTitle, categoryName) {
  document.getElementById("designName").value = designTitle;
  const catSelect = document.getElementById("orderCategory");
  for (let i = 0; i < catSelect.options.length; i++) {
    if (catSelect.options[i].value === categoryName) {
      catSelect.selectedIndex = i;
      break;
    }
  }
  orderModal.classList.add("open");
}

function closeOrderModal() {
  orderModal.classList.remove("open");
}

orderModal.addEventListener("click", (e) => {
  if (e.target === orderModal) closeOrderModal();
});

function sendWhatsAppOrder(e) {
  e.preventDefault();
  const design = document.getElementById("designName").value;
  const category = document.getElementById("orderCategory").value;
  const occasion = document.getElementById("orderOccasion").value;
  const notes = document.getElementById("customNotes").value;
  const date = document.getElementById("deliveryDate").value;
  const location = document.getElementById("deliveryLocation").value;

  const message = 
`🌸 *New Custom Inquiry - Aura Flora* 🌸

*Design Ref:* ${design}
*Category:* ${category}
*Occasion:* ${occasion}
*Delivery Date:* ${date}
*Location:* ${location}

*Customization Details:*
${notes}

Please let me know availability. Thank you!`;

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");
  closeOrderModal();
}

renderProducts("all");
