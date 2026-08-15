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

// Load Categories
async function loadCategories() {
    const res = await fetch(CAT_URL);
    const data = await res.json();
    const list = document.getElementById('cat-list');
    const cats = data.results || data;
    
    cats.forEach(cat => {
        list.innerHTML += `<li class="nav-item"><a class="nav-link" href="#">${cat.name}</a></li>`;
    });
}

// Load Products
async function loadProducts() {
    const res = await fetch(PROD_URL);
    const data = await res.json();
    const grid = document.getElementById('products-grid');

    data.results.forEach(p => {
        grid.innerHTML += `
            <div class="col-md-3 mb-4">
                <div class="card product-card h-100">
                    <img src="${p.image_url || 'https://via.placeholder.com/300'}" class="card-img-top" alt="${p.name}">
                    <div class="card-body">
                        <h6 class="card-title small">${p.name}</h6>
                        <p class="fw-bold text-dark mb-2">${p.price} DH</p>
                        <button class="btn btn-warning btn-sm w-100" onclick="addToCart(${p.id}, '${p.name.replace(/'/g, "\\'")}', ${p.price}, '${p.image_url}')">Add to Cart</button>
                    </div>
                </div>
            </div>`;
    });
}

// Start
loadCategories();
loadProducts();
updateCartCount();