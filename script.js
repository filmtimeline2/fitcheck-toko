// # Database Default
const defaultProducts = [
    { id: 1, name: "Uniqlo Cotton Oversized", category: "atasan", price: 199000, img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500", rating: 4.8 },
    { id: 2, name: "Pleated Wide Pants", category: "bawahan", price: 399000, img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500", rating: 4.7 },
    { id: 3, name: "Canvas Tote Bag XL", category: "tas", price: 149000, img: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500", rating: 4.5 },
    { id: 4, name: "Soft Knit Cardigan", category: "outer", price: 299000, img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500", rating: 4.9 },
    { id: 5, name: "Summer Floral Bundle", category: "bundle", price: 450000, img: "https://images.unsplash.com/photo-1520006403909-838d6b92c22e?w=500", rating: 5.0 },
    { id: 6, name: "Smart Ankle Pants", category: "bawahan", price: 299000, img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500", rating: 4.6 },
    { id: 7, name: "Airism Cotton Tee", category: "atasan", price: 149000, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500", rating: 4.7 },
    { id: 8, name: "White Sneakers Clean", category: "sepatu", price: 599000, img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&auto=format&fit=crop&q=60", rating: 4.8 },
    { id: 9, name: "Denim Jacket Vintage", category: "outer", price: 499000, img: "https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?w=500", rating: 4.6 },
    { id: 10, name: "Formal Blazer Black", category: "outer", price: 799000, img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500", rating: 4.9 }
];

const reviews = [
    { name: "Sarah Amalia", img: "https://randomuser.me/api/portraits/women/23.jpg", text: "Bahannya sangat nyaman dan dingin di kulit. Potongannya pas banget buat yang berhijab.", rating: 5 },
    { name: "Budi Santoso", img: "https://randomuser.me/api/portraits/men/45.jpg", text: "Pengiriman super cepat! Pesan pagi, sore sudah dikirim. Kualitas celananya juara.", rating: 5 },
    { name: "Jessica Tan", img: "https://randomuser.me/api/portraits/women/68.jpg", text: "Suka banget sama warnanya, soft pastel sesuai foto. Ga nyesel beli bundle hematnya.", rating: 4 },
    { name: "Rina Kartika", img: "https://randomuser.me/api/portraits/women/90.jpg", text: "Jahitan rapi, tidak ada benang keluar. Definisi harga kaki lima kualitas bintang lima.", rating: 5 },
    { name: "Dimas Anggara", img: "https://randomuser.me/api/portraits/men/32.jpg", text: "Outer-nya keren buat ngantor atau hangout. Ukuran L pas di badan saya (TB 175cm).", rating: 5 },
    { name: "Fani Rahmawati", img: "https://randomuser.me/api/portraits/women/44.jpg", text: "Packaging aman dan rapi, cocok banget buat kado. Adminnya juga ramah banget!", rating: 4 },
    { name: "Eko Prasetyo", img: "https://randomuser.me/api/portraits/men/86.jpg", text: "Tasnya muat laptop dan kokoh. Desain minimalis, cocok buat gaya casual.", rating: 5 },
    { name: "Maya Wulandari", img: "https://randomuser.me/api/portraits/women/29.jpg", text: "Baru pertama kali belanja di sini dan sangat puas. Bakal langganan terus sih ini.", rating: 5 },
    { name: "Gilang Ramadan", img: "https://randomuser.me/api/portraits/men/11.jpg", text: "Sepatunya empuk, dipakai jalan seharian ga bikin kaki sakit. Recommended!", rating: 4 },
    { name: "Andini Putri", img: "https://randomuser.me/api/portraits/women/54.jpg", text: "Suka banget sama konsep basic wear-nya. Gampang di-mix and match sama baju lain.", rating: 5 }
];

/* --- DATA TIM WEBSITE --- */
const teamMembers = [
    { 
        name: "Syafina Nur Apriyani", 
        nim: "202243501385", 
        img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=60" 
    },
    { 
        name: "Rahma Naedilya Syifa", 
        nim: "202243501297", 
        img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop&q=60" 
    },
    { 
        name: "Dwi Prasetyo", 
        nim: "202043502414", 
        img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=60" 
    },
    { 
        name: "Nova Oktavianti", 
        nim: "202243501338", 
        img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=60" 
    },
    { 
        name: "Puti Naula Agustin", 
        nim: "202243501370", 
        img: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&auto=format&fit=crop&q=60" 
    }
];

// # System & Utilities
function getProducts() {
    const stored = localStorage.getItem('products');
    if (!stored) {
        localStorage.setItem('products', JSON.stringify(defaultProducts));
        return defaultProducts;
    }
    return JSON.parse(stored);
}

async function loadComponent(id, file) {
    try {
        const response = await fetch(file);
        if (response.ok) {
            document.getElementById(id).innerHTML = await response.text();
            if (id === 'navbar-placeholder') {
                updateCartCount();
                setActiveMenu();
            }
        }
    } catch (err) { console.error("Error loading component:", err); }
}

function setActiveMenu() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll('nav a').forEach(link => {
        if (link.getAttribute('href') === path) link.classList.add('active');
    });
}

function showToast(msg) {
    const x = document.getElementById("toast");
    if(!x) return;
    x.innerText = msg;
    x.className = "show";
    setTimeout(() => { x.className = x.className.replace("show", ""); }, 3000);
}

// # UI Rendering
function renderProducts(targetElementId, items) {
    const grid = document.getElementById(targetElementId);
    if (!grid) return;

    if (items.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 50px; color: #888;">Produk tidak ditemukan.</div>`;
        return;
    }

    grid.innerHTML = items.map(p => `
        <div class="card" onclick="openModal(${p.id})">
            <div class="card-img-wrap">
                <img src="${p.img}" alt="${p.name}" loading="lazy">
            </div>
            <div class="card-body">
                <span class="card-cat">${p.category}</span>
                <h3 class="card-title">${p.name}</h3>
                <div class="card-price">Rp ${p.price.toLocaleString()}</div>
                <div class="card-rating">
                    <span class="material-symbols-outlined" style="font-size:16px;">star</span> ${p.rating}
                </div>
            </div>
        </div>
    `).join('');
}

function renderReviews() {
    const container = document.getElementById('review-scroller');
    if (!container) return;

    container.innerHTML = reviews.map(r => `
        <div class="review-card">
            <div class="review-header-wrap">
                <img src="${r.img}" alt="${r.name}" class="review-avatar" loading="lazy">
                <div class="review-info">
                    <span class="review-name">${r.name}</span>
                    <span class="review-stars">
                        ${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}
                    </span>
                </div>
            </div>
            <p class="review-text">${r.text}</p>
            <div class="verified-badge">Verified Purchase</div>
        </div>
    `).join('');
}

function renderTeam() {
    const container = document.getElementById('team-container');
    if (!container) return;

    container.innerHTML = teamMembers.map(member => `
        <div class="team-card">
            <div class="team-img-wrapper">
                <img src="${member.img}" alt="${member.name}" loading="lazy">
            </div>
            <div class="team-info">
                <div class="team-name">${member.name}</div>
                <div class="team-nim">${member.nim}</div>
            </div>
        </div>
    `).join('');
}

// # Modal Logic
function openModal(id) {
    const p = getProducts().find(x => x.id === id);
    if (!p) return;

    document.getElementById('m-img').src = p.img;
    document.getElementById('m-name').innerText = p.name;
    document.getElementById('m-cat').innerText = p.category;
    document.getElementById('m-price').innerText = `Rp ${p.price.toLocaleString()}`;
    document.getElementById('m-desc').innerText = "Material berkualitas tinggi dengan potongan modern yang nyaman digunakan sehari-hari. Cocok untuk dipadukan dengan berbagai gaya.";
    
    const btn = document.getElementById('m-add-btn');
    btn.onclick = () => addToCart(p.id);

    document.getElementById('productModal').style.display = 'flex';
}

function closeModal(e) {
    if (!e || e.target.id === 'productModal' || e.target.classList.contains('close-modal')) {
        document.getElementById('productModal').style.display = 'none';
    }
}

function selectSize(btn) {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// # Cart & Checkout
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const p = getProducts().find(x => x.id === id);
    const existingItem = cart.find(x => x.id === id);

    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ ...p, qty: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    closeModal();
    showToast(`"${p.name}" berhasil masuk keranjang!`);
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.innerText = totalQty;
}

function renderCartPage() {
    const tbody = document.getElementById('cart-items-body');
    const totalEl = document.getElementById('cart-total');
    const subtotalEl = document.getElementById('cart-subtotal');
    const cartContainer = document.getElementById('cart-container');
    const emptyMsg = document.getElementById('empty-cart-msg');
    
    if (!tbody) return;

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        cartContainer.style.display = 'none';
        emptyMsg.style.display = 'block';
        renderOrders();
        return;
    } else {
        cartContainer.style.display = 'block';
        emptyMsg.style.display = 'none';
    }

    let total = 0;
    tbody.innerHTML = cart.map(item => {
        total += item.price * item.qty;
        return `
            <tr>
                <td>
                    <div class="cart-item-flex">
                        <img src="${item.img}" class="cart-thumb">
                        <div>
                            <strong>${item.name}</strong><br>
                            <small>${item.category}</small>
                        </div>
                    </div>
                </td>
                <td>Rp ${item.price.toLocaleString()}</td>
                <td>
                    <div class="qty-control">
                        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                    </div>
                </td>
                <td>Rp ${(item.price * item.qty).toLocaleString()}</td>
                <td><span class="material-symbols-outlined" onclick="removeFromCart(${item.id})" style="cursor:pointer; color:red;">delete</span></td>
            </tr>
        `;
    }).join('');

    const formattedTotal = "Rp " + total.toLocaleString();
    if(totalEl) totalEl.innerText = formattedTotal;
    if(subtotalEl) subtotalEl.innerText = formattedTotal;
    renderOrders();
}

function updateQty(id, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(x => x.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCartPage();
        updateCartCount();
    }
}

function removeFromCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(x => x.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCartPage();
    updateCartCount();
}

function openCheckoutModal() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        showToast("Keranjang Anda kosong!");
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    document.getElementById('co-total-display').innerText = "Rp " + total.toLocaleString();
    document.getElementById('checkoutModal').style.display = 'flex';
}

function closeCheckoutModal(e) {
    if (!e || e.target.id === 'checkoutModal' || e.target.classList.contains('close-modal')) {
        document.getElementById('checkoutModal').style.display = 'none';
    }
}

function processPayment(e) {
    e.preventDefault();
    const name = document.getElementById('co-name').value;
    const payment = document.getElementById('co-payment').value;
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    const newOrder = {
        id: "INV-" + Date.now(),
        date: new Date().toLocaleDateString('id-ID'),
        customer: name,
        items: cart,
        total: total,
        paymentMethod: payment,
        status: "Sedang Dikemas"
    };
    
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.unshift(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.removeItem('cart');
    
    closeCheckoutModal();
    showToast("Pembayaran Berhasil!");
    renderCartPage(); 
    renderOrders(); 
}

function renderOrders() {
    const container = document.getElementById('orders-list');
    if (!container) return;
    
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    if (orders.length === 0) {
        container.innerHTML = '<p style="color: #999; text-align:center; padding:20px;">Belum ada riwayat pesanan.</p>';
        return;
    }
    
    container.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <div class="order-id">#${order.id}</div>
                    <div style="font-size:0.8rem; color:#888;">${order.date} • ${order.paymentMethod}</div>
                </div>
                <div class="order-status">
                    <span class="material-symbols-outlined" style="font-size:16px;">package_2</span>
                    ${order.status}
                </div>
            </div>
            <div class="order-items-list">
                ${order.items.map(item => `
                    <div class="order-item-row">
                        <span>${item.qty}x ${item.name}</span>
                        <span>Rp ${(item.price * item.qty).toLocaleString()}</span>
                    </div>
                `).join('')}
            </div>
            <div class="order-footer">
                <span>Total Bayar</span>
                <span style="color: var(--accent); font-size: 1.1rem;">Rp ${order.total.toLocaleString()}</span>
            </div>
        </div>
    `).join('');
}

// # Filter & Search
function filterProducts() {
    const search = document.getElementById('searchInput')?.value.toLowerCase() || "";
    const category = document.querySelector('input[name="category"]:checked')?.value || "all";
    const sort = document.getElementById('sortFilter')?.value || "default";

    let items = getProducts();

    if (category !== 'all') items = items.filter(p => p.category === category);
    if (search) items = items.filter(p => p.name.toLowerCase().includes(search));

    if (sort === 'low-high') items.sort((a, b) => a.price - b.price);
    else if (sort === 'high-low') items.sort((a, b) => b.price - a.price);

    renderProducts('product-grid', items);
}

// # Admin System
function renderAdminProducts() {
    const tbody = document.getElementById('admin-product-list');
    if (!tbody) return;

    const products = getProducts();
    products.sort((a, b) => b.id - a.id);

    if (products.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:30px;">Belum ada data produk.</td></tr>`;
        return;
    }

    tbody.innerHTML = products.map(p => `
        <tr>
            <td><img src="${p.img}" alt="img" class="admin-thumb"></td>
            <td>
                <strong>${p.name}</strong><br>
                <small style="color:#888;">ID: ${p.id}</small>
            </td>
            <td><span style="text-transform:capitalize; background:#eee; padding:2px 8px; font-size:0.75rem;">${p.category}</span></td>
            <td>Rp ${p.price.toLocaleString()}</td>
            <td>
                <div style="display:flex; gap:5px;">
                    <button class="action-btn" onclick="editProduct(${p.id})" title="Edit"><span class="material-symbols-outlined">edit_square</span></button>
                    <button class="action-btn delete" onclick="deleteProduct(${p.id})" title="Hapus"><span class="material-symbols-outlined">delete</span></button>
                </div>
            </td>
        </tr>
    `).join('');
}

function handleProductSubmit(e) {
    e.preventDefault();
    const idInput = document.getElementById('p-id').value;
    const name = document.getElementById('p-name').value;
    const price = parseInt(document.getElementById('p-price').value);
    const cat = document.getElementById('p-cat').value;
    let img = document.getElementById('p-img').value;

    if (!img) img = "https://dummyimage.com/400x400/eee/aaa?text=No+Image";

    let products = getProducts();

    if (idInput) {
        const index = products.findIndex(p => p.id == idInput);
        if (index !== -1) {
            products[index] = { ...products[index], name, price, category: cat, img };
            showToast("Produk berhasil diperbarui!");
        }
    } else {
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, name, price, category: cat, img, rating: 0, sold: 0 });
        showToast("Produk baru ditambahkan!");
    }

    localStorage.setItem('products', JSON.stringify(products));
    renderAdminProducts();
    resetForm();
}

function editProduct(id) {
    const products = getProducts();
    const p = products.find(item => item.id === id);
    if (!p) return;

    document.getElementById('p-id').value = p.id;
    document.getElementById('p-name').value = p.name;
    document.getElementById('p-price').value = p.price;
    document.getElementById('p-cat').value = p.category;
    document.getElementById('p-img').value = p.img;

    document.getElementById('form-title').innerText = "EDIT PRODUK (ID: " + id + ")";
    document.getElementById('btn-submit').innerText = "UPDATE PRODUK";
    document.getElementById('btn-cancel').style.display = "inline-block";
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteProduct(id) {
    if (!confirm("Yakin ingin menghapus produk ini?")) return;
    let products = getProducts();
    products = products.filter(p => p.id !== id);
    localStorage.setItem('products', JSON.stringify(products));
    renderAdminProducts();
    showToast("🗑️ Produk dihapus.");
}

function resetForm() {
    document.getElementById('p-id').value = "";
    document.getElementById('p-name').value = "";
    document.getElementById('p-price').value = "";
    document.getElementById('p-img').value = "";
    document.getElementById('p-cat').value = "atasan";
    document.getElementById('form-title').innerText = "TAMBAH PRODUK";
    document.getElementById('btn-submit').innerText = "SIMPAN";
    document.getElementById('btn-cancel').style.display = "none";
}

function resetDatabase() {
    if(confirm("Ini akan menghapus semua perubahan dan kembali ke data awal. Yakin?")) {
        localStorage.removeItem('products');
        location.reload();
    }
}

// # Interactions
function scrollReviews(direction) {
    const container = document.getElementById('review-scroller');
    container.scrollBy({ left: direction * 320, behavior: 'smooth' });
}

function handleContactSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = "MENGIRIM...";
    btn.disabled = true;
    btn.style.opacity = "0.7";

    setTimeout(() => {
        showToast("Terima kasih. Pesan Anda telah kami terima.");
        e.target.reset();
        btn.innerText = originalText;
        btn.disabled = false;
        btn.style.opacity = "1";
    }, 1500);
}

// # Initialization
document.addEventListener('DOMContentLoaded', () => {
    loadComponent('navbar-placeholder', 'navbar.html');
    loadComponent('footer-placeholder', 'footer.html');

    if (document.getElementById('home-grid')) {
        renderProducts('home-grid', getProducts().slice(0, 4));
    }

    if (document.getElementById('orders-list')) renderOrders();
    if (document.getElementById('cart-items-body')) renderCartPage();
    if (document.getElementById('team-container')) renderTeam();
    if (document.getElementById('admin-product-list')) renderAdminProducts();
    
    if (document.getElementById('review-scroller')) {
        renderReviews();
        document.getElementById('prev-review-btn')?.addEventListener('click', () => scrollReviews(-1));
        document.getElementById('next-review-btn')?.addEventListener('click', () => scrollReviews(1));
    }

    if (document.getElementById('product-grid')) {
        filterProducts();
        document.getElementById('searchInput').addEventListener('keyup', filterProducts);
        document.getElementById('sortFilter').addEventListener('change', filterProducts);
    }

});
