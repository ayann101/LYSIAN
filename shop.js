// --- SHOP SPECIFIC LOGIC ---
// Yeh file sirf shop.html par load hogi, lekin main script.js bhi hona chahiye saath me admin ke liye

document.addEventListener('DOMContentLoaded', () => {
    // 1. Load Data
    const data = JSON.parse(localStorage.getItem('lysian_data'));
    const container = document.getElementById('shop-container');
    
    if(container && data) {
        container.innerHTML = '';
        data.shop.forEach(item => {
            container.innerHTML += `
                <div class="card shop-item reveal" data-cat="${item.cat}">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="card-info">
                        <span class="card-tag">${item.cat}</span>
                        <h3>${item.name}</h3>
                        <p style="color:var(--white); font-size:1.2rem; margin:10px 0;">₹${item.price}</p>
                        <button class="btn-gold" style="width:100%; padding:10px; font-size:0.8rem; margin-top:0;" onclick="addToCart('${item.name}')">Add to Cart</button>
                    </div>
                </div>
            `;
        });
    }
});

// 2. Filter Logic
function filterShop() {
    const category = document.getElementById('shop-category').value;
    const items = document.querySelectorAll('.shop-item');

    items.forEach(item => {
        if (category === 'all' || item.getAttribute('data-cat') === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// 3. Cart Logic
function addToCart(itemName) {
    alert("Success! " + itemName + " added to your Royal Cart.");
}