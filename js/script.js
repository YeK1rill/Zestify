function toggleDropdown() {
    document.getElementById('custom-select').classList.toggle('open');
}

let cart = [];

// Добавление товара в корзину
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCart();
    }
}

// Удаление товара из корзины
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Обновление списка товаров и суммы
function updateCart() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Кошик поки порожній</p>';
        cartTotal.innerText = '0 ₴';
        return;
    }

    let total = 0;
    cartItems.innerHTML = '';

    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span>${item.price} ₴</span>
            </div>
            <button class="remove-item" onclick="removeFromCart(${index})">Видалити</button>
        `;
        cartItems.appendChild(div);
    });

    cartTotal.innerText = `${total} ₴`;
}

// Открыть / закрыть окно корзины
function toggleCart() {
    document.getElementById('cart-overlay').classList.toggle('open');
}

// Оформление заказа
function checkout() {
    if (cart.length === 0) {
        alert('Кошик порожній! Додайте товари перед оформленням.');
        return;
    }
    alert('Дякуємо за замовлення! Ми зв’яжемося з вами найближчим часом.');
    cart = [];
    updateCart();
    toggleCart();
}

const products = [
    { 
        id: 1, 
        name: "Apple AirPods Max Space Gray MGYH3", 
        category: "electronics", 
        price: 15199, 
        img: "https://maestro-parfum.com.ua/media/navushnyky-apple-airpods-max-space-gray-mgyh3-foto-1.jpg", 
        desc: "Навушники" 
    },
    { 
        id: 2, 
        name: "Samsung Galaxy Book5", 
        category: "electronics", 
        price: 97099, 
        img: "https://maestro-parfum.com.ua/media/noutbuk-samsung-galaxy-book5-np960qha-kg1us-1.jpg", 
        desc: "Ноутбук" 
    },
    { 
        id: 3, 
        name: "Samsung Galaxy Fold5 12/256GB Cream", 
        category: "electronics", 
        price: 34499, 
        img: "https://maestro-parfum.com.ua/media/smartfon-samsung-galaxy-fold5-12-256gb-cream-sm-f946bzeb-1.jpg", 
        desc: "Смартфон" 
    },
    {
        id: 4, 
        name: "PETKIT Purobot Max PRO With Cam Self-Clean", 
        category: "home", 
        price: 21793, 
        img: "https://maestro-parfum.com.ua/media/smart-lotok-petkit-purobot-max-pro-with-cam-self-clean-p9904-1.jpg", 
        desc: "Смарт лоток" 
    },
    {
        id: 5, 
        name: "BRESSER Messier 6 Dobson Planetary Solar", 
        category: "home", 
        price: 25993, 
        img: "https://maestro-parfum.com.ua/media/teleskop-bresser-messier-6-dobson-planetary-solar-4716416-1.jpg", 
        desc: "Телескоп" 
    },
    {
        id: 6, 
        name: "Barco ClickShare CX-30 Gen 2", 
        category: "accessories", 
        price: 60693, 
        img: "https://maestro-parfum.com.ua/media/systema-bezdrotovykh-konferentsii-barco-clickshare-cx-30-gen-2-r9861613eub2-1.jpg", 
        desc: "Система бездротових конференцій" 
    },
    {
        id: 7, 
        name: "Logitech Group Video Conferencing System", 
        category: "accessories", 
        price: 27368, 
        img: "https://maestro-parfum.com.ua/media/systema-videokonferentszv-039-iazku-logitech-group-video-conferencing-system-960-001057-1.jpg", 
        desc: "Система відеоконференцзв'язку" 
    },
    {
        id: 8, 
        name: "ASUS Master Thunderbolt 5 Dock DC510", 
        category: "accessories", 
        price: 15393, 
        img: "https://maestro-parfum.com.ua/media/dok-stantsiia-asus-master-thunderbolt-5-dock-dc510-90xb09nn-bds010-1.jpg", 
        desc: "Док-станція" 
    },
    {
        id: 9, 
        name: "HP Pro Laminator 1100 A3", 
        category: "accessories", 
        price: 17593, 
        img: "https://maestro-parfum.com.ua/media/laminator-hp-pro-laminator-1100-a3-3168-1.jpg", 
        desc: "Ламінатор" 
    },
    {
        id: 10, 
        name: "POLY Studio V12 Video Bar", 
        category: "accessories", 
        price: 47368, 
        img: "https://maestro-parfum.com.ua/media/konferents-kamera-poly-studio-v12-video-bar-a9dd8aa-1.jpg", 
        desc: "Конференц-камера" 
    },
    {
        id: 11, 
        name: "WACOM Cintiq Pro 22", 
        category: "accessories", 
        price: 27168, 
        img: "https://maestro-parfum.com.ua/media/pidstavka-dlia-hrafichnoho-plansheta-wacom-cintiq-pro-22-ack64802kz-2.jpg", 
        desc: "Підставка для графічного планшета" 
    },
    {
        id: 12, 
        name: "STEELSERIES Apex Pro TKL Gen 3 - UA Black", 
        category: "accessories", 
        price: 12768, 
        img: "https://maestro-parfum.com.ua/media/klav-steelseries-apex-pro-tkl-gen-3-ua-black-64740-1.jpg", 
        desc: "Клав" 
    },
    {
        id: 13, 
        name: "KANDAO Meeting Ultra Standard 4K 360 degree video conference camera", 
        category: "accessories", 
        price: 63943, 
        img: "https://maestro-parfum.com.ua/media/konferents-kamera-kandao-meeting-ultra-standard-4k-360-degree-video-conference-camera-mt1002-1.jpg", 
        desc: "Конференц-камера" 
    },
    { 
        id: 14, 
        name: "Apple iPhone 15 256GB Blue", 
        category: "electronics", 
        price: 25299, 
        img: "https://maestro-parfum.com.ua/media/smartfon-apple-iphone-15-256gb-blue-mtp93-1.jpg", 
        desc: "Смартфон" 
    },
    { 
        id: 15, 
        name: "APPLE iPhone 16 128GB Teal", 
        category: "electronics", 
        price: 30599, 
        img: "https://maestro-parfum.com.ua/media/apple-iphone-16-128gb-teal-myed3sx-a-1.jpg", 
        desc: "Смартфон" 
    },
    { 
        id: 16, 
        name: "APPLE iPhone 17 Pro Max 512GB Cosmic Orange", 
        category: "electronics", 
        price: 62099, 
        img: "https://maestro-parfum.com.ua/media/apple-iphone-17-pro-max-512gb-cosmic-orange-mfyt4af-a-1.jpg", 
        desc: "Смартфон" 
    },
    { 
        id: 17, 
        name: "Apple Watch Ultra 2 GPS + Cellular 49 мм Black Titanium Case, Black Ocean Band", 
        category: "electronics", 
        price: 24700, 
        img: "https://maestro-parfum.com.ua/media/smart-hodynnyk-apple-watch-ultra-2-gps-cellular-49mm-black-titanium-case-w-black-ocean-band-mx4p3-foto-1.jpg", 
        desc: "смарт-годинник" 
    },
    { 
        id: 18, 
        name: "Apple Watch Series 9 GPS 45 мм Midnight Aluminum Case, Midnight S. Band - M/L", 
        category: "electronics", 
        price: 7199, 
        img: "https://maestro-parfum.com.ua/media/smart-hodynnyk-apple-watch-series-9-gps-45mm-midnight-aluminum-case-w-midnight-s-band-m-l-mr9a3-foto-1.jpg", 
        desc: "смарт-годинник" 
    },
];

let currentCategory = 'all';

function renderProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    const searchInput = document.getElementById('searchInput');
    const searchText = searchInput ? searchInput.value.toLowerCase() : '';
    grid.innerHTML = '';

    const filtered = products.filter(item => {
        const matchCat = currentCategory === 'all' || item.category === currentCategory;
        const matchSearch = item.name.toLowerCase().includes(searchText);
        return matchCat && matchSearch;
    });

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        const imageContent = product.img.startsWith('http') || product.img.includes('/')
            ? `<img src="${product.img}" alt="${product.name}">`
            : product.img;

        card.innerHTML = `
            <div class="product-img">${imageContent}</div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-bottom">
                    <span class="product-price">${product.price} ₴</span>
                    <button class="add-btn" onclick="addToCart(${product.id})">У кошик</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function changeCategory(category) {
    currentCategory = category;
    renderProducts();
}

const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
if (searchBtn) searchBtn.addEventListener('click', renderProducts);
if (searchInput) searchInput.addEventListener('input', renderProducts);

renderProducts();

function subscribeDiscount(event) {
    event.preventDefault();
    const emailInput = document.getElementById('discount-email');
    const email = emailInput.value.trim();
    alert(`Дякуємо! Промокод ZEST10 надіслано на ${email}`);
    emailInput.value = '';
}