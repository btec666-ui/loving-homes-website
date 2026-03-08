 /* ========================================
   LOVING HOMES - MAIN SCRIPT
   ======================================== */

 



/* ========================================
   2. Google Translate
   ======================================== */

function googleTranslateElementInit(){

new google.translate.TranslateElement({

pageLanguage:"ar",
includedLanguages:"ar,en,fr,es,de,zh-CN",
layout:google.translate.TranslateElement.InlineLayout.SIMPLE

},"google_translate_element");

}


 
/* ========================================
   ACCESSIBILITY SYSTEM - FIXED
   ======================================== */

let accessibilitySettings = {
  fontSize: "normal",
  contrast: "normal",
  lineSpacing: "normal",
  fontFamily: "normal",
  reduceMotion: false,
  highlightLinks: false
};

// تحميل الإعدادات المحفوظة
function loadAccessibilitySettings() {
  const saved = localStorage.getItem("lovingAccessibility");
  if (saved) {
    try {
      accessibilitySettings = JSON.parse(saved);
    } catch (e) {
      console.log("خطأ في تحميل إعدادات الوصول");
    }
  }
}

// حفظ الإعدادات
function saveAccessibilitySettings() {
  localStorage.setItem("lovingAccessibility", JSON.stringify(accessibilitySettings));
}

// تطبيق الإعدادات على الصفحة
function applyAccessibilitySettings() {
  document.body.classList.remove(
    "font-small", "font-normal", "font-large", "font-xlarge",
    "high-contrast", "dark-mode", "light-mode",
    "line-spacing-normal", "line-spacing-wide", "line-spacing-extra-wide",
    "font-dyslexic",
    "reduce-motion",
    "highlight-links"
  );

  document.body.classList.add(`font-${accessibilitySettings.fontSize}`);

  if (accessibilitySettings.contrast !== "normal") {
    document.body.classList.add(
      accessibilitySettings.contrast === "high" ? "high-contrast" :
      accessibilitySettings.contrast === "dark" ? "dark-mode" : "light-mode"
    );
  }

  if (accessibilitySettings.lineSpacing !== "normal") {
    document.body.classList.add(`line-spacing-${accessibilitySettings.lineSpacing}`);
  }

  if (accessibilitySettings.fontFamily === "dyslexic") {
    document.body.classList.add("font-dyslexic");
  }

  if (accessibilitySettings.reduceMotion) {
    document.body.classList.add("reduce-motion");
  }

  if (accessibilitySettings.highlightLinks) {
    document.body.classList.add("highlight-links");
  }

  // تحديث الـ checkboxes إذا موجودة
  const motionCheckbox = document.getElementById("reduceMotion");
  if (motionCheckbox) motionCheckbox.checked = accessibilitySettings.reduceMotion;

  const linksCheckbox = document.getElementById("highlightLinks");
  if (linksCheckbox) linksCheckbox.checked = accessibilitySettings.highlightLinks;
}

// فتح وإغلاق لوحة الوصول
function initAccessibilityPanel() {
  const toggle = document.getElementById("accessibilityToggle");
  const menu = document.getElementById("accessibilityMenu");

  if (!toggle || !menu) return;

  toggle.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    menu.classList.toggle("open");
  });

  document.addEventListener("click", function (e) {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
      menu.classList.remove("open");
    }
  });
}

// حجم الخط
function changeFontSize(size) {
  accessibilitySettings.fontSize = size;
  applyAccessibilitySettings();
  saveAccessibilitySettings();
}

// التباين
function setContrast(mode) {
  accessibilitySettings.contrast = mode;
  applyAccessibilitySettings();
  saveAccessibilitySettings();
}

// تباعد الأسطر
function setLineSpacing(spacing) {
  accessibilitySettings.lineSpacing = spacing;
  applyAccessibilitySettings();
  saveAccessibilitySettings();
}

// نوع الخط
function setFontFamily(type) {
  accessibilitySettings.fontFamily = type;
  applyAccessibilitySettings();
  saveAccessibilitySettings();
}

// إيقاف الحركات
function toggleMotion() {
  const checkbox = document.getElementById("reduceMotion");
  accessibilitySettings.reduceMotion = checkbox ? checkbox.checked : false;
  applyAccessibilitySettings();
  saveAccessibilitySettings();
}

// تمييز الروابط
function toggleLinkHighlight() {
  const checkbox = document.getElementById("highlightLinks");
  accessibilitySettings.highlightLinks = checkbox ? checkbox.checked : false;
  applyAccessibilitySettings();
  saveAccessibilitySettings();
}

// إعادة تعيين
function resetAccessibility() {
  accessibilitySettings = {
    fontSize: "normal",
    contrast: "normal",
    lineSpacing: "normal",
    fontFamily: "normal",
    reduceMotion: false,
    highlightLinks: false
  };

  applyAccessibilitySettings();
  saveAccessibilitySettings();
  alert("✅ تم إعادة تعيين إعدادات الوصول");
}



/* ========================================
   4. النماذج
   ======================================== */

function initForms(){

const contactForm=document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

alert("تم إرسال الرسالة بنجاح");

this.reset();

});

}

const bookingForm=document.getElementById("bookingForm");

if(bookingForm){

bookingForm.addEventListener("submit",function(e){

e.preventDefault();

alert("تم إرسال طلب الحجز");

this.reset();

});

}

}



/* ========================================
   5. FAQ
   ======================================== */

function toggleFaq(element){

const item=element.closest(".faq-item");

if(item){

item.classList.toggle("active");

}

}

window.toggleFaq=toggleFaq;



/* ========================================
   6. بيانات المنتجات
   ======================================== */

const productsData = [
  {
    id: 1,
    name: "طعام جاف للكلاب",
    brand: "Royal Canin",
    category: "food",
    price: 250,
    rating: 4.8,
    image: "images/products/dog-food.jpg",
    colors: ["ذهبي", "أزرق", "أبيض"],
    description: "طعام جاف متوازن للكلاب يحتوي على العناصر الغذائية الأساسية لدعم النمو والطاقة وصحة الفرو والهضم."
  },
  {
    id: 2,
    name: "طعام رطب",
    brand: "Hill's",
    category: "food",
    price: 180,
    rating: 4.5,
    image: "images/products/wet-food.jpg",
    colors: ["أزرق", "أخضر"],
    description: "طعام رطب غني بالبروتين والنكهات المحببة للكلاب، مناسب للوجبات اليومية أو كإضافة غذائية."
  },
  {
    id: 3,
    name: "مكافآت وحلويات",
    brand: "Pedigree",
    category: "food",
    price: 65,
    rating: 4.3,
    image: "images/products/treats.jpg",
    colors: ["برتقالي", "أصفر"],
    description: "حلويات ومكافآت تدريب مناسبة لتشجيع الكلب وتحفيزه أثناء التدريب واللعب."
  },
  {
    id: 4,
    name: "شامبو للكلاب",
    brand: "Douxo",
    category: "grooming",
    price: 120,
    rating: 4.7,
    image: "images/products/shampoo.jpg",
    colors: ["وردي", "أبيض"],
    description: "شامبو لطيف للكلاب يساعد على تنظيف الفرو وترطيبه مع رائحة منعشة ومناسبة للبشرة الحساسة."
  },
  {
    id: 5,
    name: "فرشاة تنظيف",
    brand: "Furminator",
    category: "grooming",
    price: 95,
    rating: 4.4,
    image: "images/products/brush.jpg",
    colors: ["أسود", "أزرق"],
    description: "فرشاة عملية لإزالة الشعر الزائد والمحافظة على نظافة الفرو وتقليل التشابك."
  },
  {
    id: 6,
    name: "مقص أظافر",
    brand: "PetSafe",
    category: "grooming",
    price: 85,
    rating: 4.1,
    image: "images/products/nail-cutter.jpg",
    colors: ["أحمر", "أسود"],
    description: "مقص أظافر آمن وسهل الاستخدام يساعد في العناية المنتظمة بأظافر الكلب."
  },
  {
    id: 7,
    name: "كرة مطاطية",
    brand: "Kong",
    category: "toys",
    price: 70,
    rating: 4.6,
    image: "images/products/ball.jpg",
    colors: ["أحمر", "أزرق", "أخضر"],
    description: "كرة مطاطية قوية ومناسبة للعب اليومي وتفريغ طاقة الكلاب بطريقة ممتعة وآمنة."
  },
  {
    id: 8,
    name: "عظم مضغ",
    brand: "Nylabone",
    category: "toys",
    price: 55,
    rating: 4.0,
    image: "images/products/bone.jpg",
    colors: ["بيج", "بني"],
    description: "عظم مضغ يساعد على التسلية وتقوية الأسنان وتوجيه سلوك المضغ بشكل آمن."
  },
  {
    id: 9,
    name: "مقود كلب",
    brand: "Flexi",
    category: "accessories",
    price: 150,
    rating: 4.5,
    image: "images/products/leash.jpg",
    colors: ["أسود", "أحمر", "أزرق"],
    description: "مقود عملي ومتين للمشي اليومي، يمنح تحكمًا أفضل وراحة أثناء الخروج."
  },
  {
    id: 10,
    name: "حزام رقبة",
    brand: "Ruffwear",
    category: "accessories",
    price: 220,
    rating: 4.9,
    image: "images/products/harness.jpg",
    colors: ["برتقالي", "أسود"],
    description: "حزام رقبة مريح وآمن للكلاب، مناسب للمشي والرحلات ويقلل الضغط على الرقبة."
  },
  {
    id: 11,
    name: "وعاء طعام",
    brand: "Neater",
    category: "accessories",
    price: 110,
    rating: 4.2,
    image: "images/products/bowl.jpg",
    colors: ["فضي", "أبيض"],
    description: "وعاء طعام عملي يساعد على تقديم الطعام أو الماء بشكل منظم ومناسب للاستخدام اليومي."
  }
];


 /* =========================
   CART SYSTEM - ADVANCED
========================= */

let cart = JSON.parse(localStorage.getItem("lovingCart")) || [];
let favorites = JSON.parse(localStorage.getItem("lovingFavorites")) || [];
let selectedColors = JSON.parse(localStorage.getItem("lovingColors")) || {};

function saveCart(){
  localStorage.setItem("lovingCart", JSON.stringify(cart));
}

function saveFavorites(){
  localStorage.setItem("lovingFavorites", JSON.stringify(favorites));
}

function saveColors(){
  localStorage.setItem("lovingColors", JSON.stringify(selectedColors));
}

function bumpCartCounter(){
  const cartCountEl = document.getElementById("cartCount");
  if(!cartCountEl) return;
  cartCountEl.classList.remove("bump");
  void cartCountEl.offsetWidth;
  cartCountEl.classList.add("bump");
}

function showCartToast(message = "تمت إضافة المنتج إلى السلة 🛒"){
  const toast = document.getElementById("cartToast");
  if(!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

function openCartSidebar(){
  const sidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  if(sidebar) sidebar.classList.add("show");
  if(overlay) overlay.classList.add("show");
}

function closeCartSidebar(){
  const sidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  if(sidebar) sidebar.classList.remove("show");
  if(overlay) overlay.classList.remove("show");
}

function updateCartCount(){
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);

  const byId = document.getElementById("cartCount");
  if(byId) byId.textContent = total;

  document.querySelectorAll(".cart-count").forEach(el => {
    el.textContent = total;
  });
}

function addToCart(productId){
  const product = productsData.find(p => p.id === productId);
  if(!product) return;

  const color = selectedColors[productId] || product.colors[0];
  const existingItem = cart.find(item => item.id === productId && item.color === color);

  if(existingItem){
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      color: color,
      quantity: 1
    });
  }

  saveCart();
  updateCartCount();
  renderCart();
  bumpCartCounter();
  showCartToast();
  openCartSidebar();
}

function renderCart(){
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  if(!cartItems || !cartTotal) return;

  if(cart.length === 0){
    cartItems.innerHTML = `<p class="empty-cart">السلة فارغة حاليًا.</p>`;
    cartTotal.textContent = "0";
    return;
  }

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>اللون: ${item.color}</p>
          <p>السعر: ${item.price} HKD</p>
          <div class="cart-qty">
            <button onclick="changeQuantity(${index}, -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${index}, 1)">+</button>
          </div>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${index})">حذف</button>
      </div>
    `;
  });

  cartTotal.textContent = total;
}

function changeQuantity(index, change){
  cart[index].quantity += change;

  if(cart[index].quantity <= 0){
    cart.splice(index, 1);
  }

  saveCart();
  updateCartCount();
  renderCart();
}

function removeFromCart(index){
  cart.splice(index, 1);
  saveCart();
  updateCartCount();
  renderCart();
}

function clearCart(){
  cart = [];
  saveCart();
  updateCartCount();
  renderCart();
  showCartToast("تم تفريغ السلة");
}

function toggleFavorite(productId){
  const index = favorites.indexOf(productId);

  if(index === -1){
    favorites.push(productId);
  } else {
    favorites.splice(index, 1);
  }

  saveFavorites();
  updateFavoritesUI();
}

function updateFavoritesUI(){
  document.querySelectorAll(".product-card").forEach(card => {
    const id = Number(card.dataset.id);
    const favBtn = card.querySelector(".favorite-btn");
    if(favBtn){
      favBtn.textContent = favorites.includes(id) ? "❤️" : "♡";
      favBtn.classList.toggle("active", favorites.includes(id));
    }
  });
}

function selectColor(button, productId, colorName){
  const productCard = button.closest(".product-card");
  if(productCard){
    productCard.querySelectorAll(".color-dot").forEach(dot => dot.classList.remove("active"));
  }

  button.classList.add("active");

  const colorText = document.getElementById(`selectedColor-${productId}`);
  if(colorText){
    colorText.textContent = colorName;
  }

  selectedColors[productId] = colorName;
  saveColors();
}
 


/* ========================================
   11. صفحة المنتج
   ======================================== */

function renderSingleProductPage(){

const container=document.getElementById("singleProductContainer");

if(!container) return;

const params=new URLSearchParams(window.location.search);
const id=Number(params.get("id"));

const product=productsData.find(p=>p.id===id);

if(!product){

container.innerHTML="<h2>المنتج غير موجود</h2>";
return;

}

container.innerHTML=`

<div class="single-product">

<img src="${product.image}" width="350">

<div>

<h2>${product.name}</h2>

<p>${product.brand}</p>

<p>${product.description}</p>

<h3>${product.price} HKD</h3>

<button onclick="addToCart(${product.id})">

أضف للسلة

</button>

</div>

</div>

`;

}



/* ========================================
   12. فلترة المتجر
   ======================================== */

function setupShopFilters() {
  const searchInput = document.getElementById("productSearch");
  const priceRange = document.getElementById("priceRange");
  const priceValue = document.getElementById("priceValue");
  const sortSelect = document.getElementById("sortProducts");
  const categoryButtons = document.querySelectorAll(".category-btn");
  const productsGrid = document.getElementById("productsGrid");

  if (!productsGrid) return;

  let currentCategory = "all";

  function normalizeText(text) {
    return (text || "")
      .toString()
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function filterProducts() {
    const searchTerm = normalizeText(searchInput ? searchInput.value : "");
    const maxPrice = priceRange ? Number(priceRange.value) : 999999;
    const sortValue = sortSelect ? sortSelect.value : "default";

    const cards = [...productsGrid.querySelectorAll(".product-card")];

    cards.forEach(card => {
      const category = card.dataset.category || "";
      const price = Number(card.dataset.price || 0);
      const name = normalizeText(card.dataset.name || "");
      const brand = normalizeText(card.dataset.brand || "");
      const description = normalizeText(card.dataset.description || "");

      const matchesCategory =
        currentCategory === "all" || category === currentCategory;

      const matchesPrice = price <= maxPrice;

      const matchesSearch =
        searchTerm === "" ||
        name.includes(searchTerm) ||
        brand.includes(searchTerm) ||
        description.includes(searchTerm);

      card.style.display =
        matchesCategory && matchesPrice && matchesSearch ? "block" : "none";
    });

    if (sortValue !== "default") {
      const visibleCards = cards.filter(card => card.style.display !== "none");

      visibleCards.sort((a, b) => {
        const priceA = Number(a.dataset.price || 0);
        const priceB = Number(b.dataset.price || 0);
        const ratingA = Number(a.dataset.rating || 0);
        const ratingB = Number(b.dataset.rating || 0);

        if (sortValue === "low-high") return priceA - priceB;
        if (sortValue === "high-low") return priceB - priceA;
        if (sortValue === "rating") return ratingB - ratingA;
        return 0;
      });

      visibleCards.forEach(card => productsGrid.appendChild(card));
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
    searchInput.addEventListener("keyup", filterProducts);
  }

  if (priceRange && priceValue) {
    priceValue.textContent = priceRange.value;
    priceRange.addEventListener("input", () => {
      priceValue.textContent = priceRange.value;
      filterProducts();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", filterProducts);
  }

  categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      categoryButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category || "all";
      filterProducts();
    });
  });

  filterProducts();
}




/* ========================================
   ACCESSIBILITY PANEL
======================================== */

function initAccessibilityPanel(){

const toggle = document.getElementById("accessibilityToggle");
const menu = document.getElementById("accessibilityMenu");

if(!toggle || !menu) return;

toggle.addEventListener("click", function(e){

e.preventDefault();
menu.classList.toggle("open");

});

document.addEventListener("click", function(e){

if(!menu.contains(e.target) && !toggle.contains(e.target)){
menu.classList.remove("open");
}

});

}



/* ========================================
   TEXT TO SPEECH - FIXED
======================================== */

 let synth = window.speechSynthesis;
let currentUtterance = null;
let isSpeakingNow = false;
let availableVoices = [];
let readingSpeed = 1;
let selectedVoiceName = "";

function loadVoices() {
  availableVoices = synth.getVoices() || [];
  const voiceSelect = document.getElementById("voiceSelect");
  if (!voiceSelect) return;

  voiceSelect.innerHTML = '<option value="">الصوت الافتراضي</option>';
  availableVoices.forEach(voice => {
    const option = document.createElement("option");
    option.value = voice.name;
    option.textContent = `${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(option);
  });

  if (selectedVoiceName) voiceSelect.value = selectedVoiceName;
}

function changeVoice(voiceName) {
  selectedVoiceName = voiceName;
}

function setSpeed(speed) {
  readingSpeed = speed;
  document.querySelectorAll(".speed-btn").forEach(btn => btn.classList.remove("active"));
  if (event && event.target) event.target.classList.add("active");
}

function clearTextSelection() {
  const selection = window.getSelection();
  if (selection && selection.rangeCount > 0) {
    selection.removeAllRanges();
  }
}

function removeHighlight() {
  document.querySelectorAll(".highlight-reading").forEach(el => {
    el.classList.remove("highlight-reading");
  });
}

function highlightElement(element) {
  removeHighlight();
  if (element) element.classList.add("highlight-reading");
}

function detectLanguage(text) {
  return /[\u0600-\u06FF]/.test(text) ? "ar-SA" : "en-US";
}

function getVoiceForLanguage(lang) {
  if (!availableVoices.length) return null;

  if (selectedVoiceName) {
    const selected = availableVoices.find(v => v.name === selectedVoiceName);
    if (selected) return selected;
  }

  if (lang.startsWith("ar")) {
    return availableVoices.find(v => v.lang.includes("ar")) || null;
  }

  return availableVoices.find(v => v.lang.includes("en")) || availableVoices[0] || null;
}

function stopReading() {
  isSpeakingNow = false;
  if (synth.speaking || synth.pending || synth.paused) {
    synth.cancel();
  }
  currentUtterance = null;
  removeHighlight();
}

function speakText(text, element = null) {
  if (!text || !text.trim()) {
    alert("الرجاء تحديد نص أولاً");
    return;
  }

  // منع التكرار
  if (isSpeakingNow) {
    stopReading();
  }

  setTimeout(() => {
    const lang = detectLanguage(text);

    currentUtterance = new SpeechSynthesisUtterance(text);
    currentUtterance.lang = lang;
    currentUtterance.rate = readingSpeed;
    currentUtterance.pitch = 1;
    currentUtterance.volume = 1;

    const voice = getVoiceForLanguage(lang);
    if (voice) currentUtterance.voice = voice;

    currentUtterance.onstart = () => {
      isSpeakingNow = true;
      highlightElement(element);
    };

    currentUtterance.onend = () => {
      isSpeakingNow = false;
      currentUtterance = null;
      removeHighlight();
    };

    currentUtterance.onerror = () => {
      isSpeakingNow = false;
      currentUtterance = null;
      removeHighlight();
    };

    synth.cancel(); // مهم جدًا لمنع التكرار
    synth.speak(currentUtterance);
  }, 100);
}

function onStartReading() {
  if (isSpeakingNow) {
    stopReading();
    return;
  }

  const selection = window.getSelection();
  const selectedText = selection.toString().trim();

  if (!selectedText) {
    alert("حددي نص أولاً ثم اضغطي قراءة");
    return;
  }

  const element = selection.anchorNode ? selection.anchorNode.parentElement : null;
  clearTextSelection();
  speakText(selectedText, element);
}

function onReadPageAloud() {
  if (isSpeakingNow) {
    stopReading();
    return;
  }

  const elements = document.querySelectorAll("h1, h2, h3, p, li");
  let pageText = "";

  elements.forEach(el => {
    const text = el.textContent.trim();
    if (text) pageText += text + ". ";
  });

  speakText(pageText, null);
}

function onStopReading() {
  stopReading();
}

window.onStartReading = onStartReading;
window.onStopReading = onStopReading;
window.onReadPageAloud = onReadPageAloud;
window.setSpeed = setSpeed;
window.changeVoice = changeVoice;

if (speechSynthesis.onvoiceschanged !== undefined) {
  speechSynthesis.onvoiceschanged = loadVoices;
}


/* ========================================
   13. تشغيل النظام
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {
  loadAccessibilitySettings();
  applyAccessibilitySettings();
  initAccessibilityPanel();

  initForms();

  updateCartCount();
  renderCart();
  updateFavoritesUI();
  setupShopFilters();
  renderSingleProductPage();

  loadVoices();

  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
      closeCartSidebar();
    }
  });
});

console.log("LOVING HOMES MAIN.JS LOADED");