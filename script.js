const products = [
    { name: "iPhone 15 Pro", price: "KSh 145,000", cat: "Phones", img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=400" },
    { name: "Samsung 55' UHD TV", price: "KSh 58,000", cat: "TVs", img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=400" },
    { name: "RGB Snake Lights 5m", price: "KSh 1,200", cat: "Lighting", img: "https://images.unsplash.com/photo-1550537687-c91072c4792d?auto=format&fit=crop&w=400" },
    { name: "LED Professional Ring Light", price: "KSh 2,800", cat: "Accessories", img: "https://images.unsplash.com/photo-1589311631526-97c992762e5b?auto=format&fit=crop&w=400" },
    { name: "Sony Bass Headphones", price: "KSh 4,500", cat: "Accessories", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400" },
    { name: "Smart LED Bulb", price: "KSh 850", cat: "Bulbs", img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=400" }
];

const grid = document.getElementById('productGrid');
const search = document.getElementById('searchBar');

function displayProducts(items) {
    grid.innerHTML = items.map(p => `
        <div class="product-card reveal">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p style="color: #00d2ff; font-weight: bold;">${p.price}</p>
            <button onclick="orderViaWhatsApp('${p.name}')" style="background: #25D366; width: 100%; margin-top: 10px;">
                <i class="fab fa-whatsapp"></i> Buy on WhatsApp
            </button>
        </div>
    `).join('');
}

function orderViaWhatsApp(productName) {
    const phone = "254112177182"; // Kenyan format for WhatsApp links
    const message = encodeURIComponent(`Hello Muturi and Sons, I would like to buy the ${productName}. Is it available?`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}

// Search Functionality
search.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(term) || p.cat.toLowerCase().includes(term));
    displayProducts(filtered);
});

// Scroll Reveal Animation Logic
window.addEventListener('scroll', () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        if (revealTop < windowHeight - 100) {
            reveal.classList.add('active');
        }
    });
});

// Initial Load
displayProducts(products);
