const API_BASE = 'https://api.mmarket.ma/api';
const CAT_URL = `${API_BASE}/categories/`;
const PROD_URL = `${API_BASE}/products/?include_descendants=true&page=1`;

// LocalStorage Cart
function getCart() { return JSON.parse(localStorage.getItem('cart')) || {}; }
function updateCartCount() {
    const cart = getCart();
    const count = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
    const el = document.getElementById('cart-count');
    if (el) el.innerText = count;
}

function addToCart(id, name, price, img) {
    let cart = getCart();
    if (cart[id]) { cart[id].qty++; } 
    else { cart[id] = { name, price, img, qty: 1 }; }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Ajouté au panier !');
}

// Load Categories - SECURE VERSION
async function loadCategories() {
    const res = await fetch(CAT_URL);
    const data = await res.json();
    const list = document.getElementById('cat-list');
    const cats = data.results || data;
    
    cats.forEach(cat => {
        const li = document.createElement('li');
        li.className = 'nav-item';
        
        const a = document.createElement('a');
        a.className = 'nav-link';
        a.href = '#';
        a.textContent = cat.name; // Safe - no HTML injection
        
        li.appendChild(a);
        list.appendChild(li);
    });
}

// Load Products - SECURE VERSION
async function loadProducts() {
    const res = await fetch(PROD_URL);
    const data = await res.json();
    const grid = document.getElementById('products-grid');

    data.results.forEach(p => {
        const col = document.createElement('div');
        col.className = 'col-md-3 mb-4';
        
        const card = document.createElement('div');
        card.className = 'card product-card h-100';
        
        const img = document.createElement('img');
        img.src = p.image_url || 'https://via.placeholder.com/300';
        img.className = 'card-img-top';
        img.alt = p.name;
        
        const cardBody = document.createElement('div');
        cardBody.className = 'card-body';
        
        const title = document.createElement('h6');
        title.className = 'card-title small';
        title.textContent = p.name;
        
        const price = document.createElement('p');
        price.className = 'fw-bold text-dark mb-2';
        price.textContent = `${p.price} DH`;
        
        const btn = document.createElement('button');
        btn.className = 'btn btn-warning btn-sm w-100';
        btn.textContent = 'Add to Cart';
        
        // Store data as attributes (safe)
        btn.dataset.id = p.id;
        btn.dataset.name = p.name;
        btn.dataset.price = p.price;
        btn.dataset.img = p.image_url || 'https://via.placeholder.com/300';
        
        // Event listener instead of inline onclick
        btn.addEventListener('click', function() {
            addToCart(
                this.dataset.id,
                this.dataset.name,
                this.dataset.price,
                this.dataset.img
            );
        });
        
        cardBody.appendChild(title);
        cardBody.appendChild(price);
        cardBody.appendChild(btn);
        
        card.appendChild(img);
        card.appendChild(cardBody);
        
        col.appendChild(card);
        grid.appendChild(col);
    });
}

// Start
loadCategories();
loadProducts();
updateCartCount();