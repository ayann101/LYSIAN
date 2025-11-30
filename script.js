// --- 1. PAGE LOAD & SETUP ---
window.onload = function() {
    
    // Curtain Animation
    const curtain = document.createElement('div');
    curtain.className = 'page-curtain';
    document.body.prepend(curtain);

    setTimeout(() => {
        document.body.classList.add('page-loaded');
    }, 100);

    // Data check and Reset (Experts ki photo dikhane ke liye reset zaroori hai)
    let data = JSON.parse(localStorage.getItem('lysian_data'));
    // Agar data hai lekin expert me profileImg nahi hai, to update karo
    if(data && data.experts && !data.experts[0].profileImg) {
        localStorage.removeItem('lysian_data');
    }

    initializeData();

    // Check Current Page Logic
    if(document.getElementById('construction-container')) loadConstruction();
    
    if(document.getElementById('expert-container')) {
        loadExperts();
        // Check agar Home/Project page se koi request aayi hai expert kholne ki
        checkRedirectRequest(); 
    }
    
    if(document.getElementById('shop-container')) loadShop(); 

    // Scroll Animation
    window.addEventListener('scroll', revealElements);
    setupMobileMenu();
};

// --- 2. MOBILE MENU ---
function setupMobileMenu() {
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if(menuBtn) {
        menuBtn.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'white';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            }
        });
    }
}

// --- 3. SCROLL REVEAL ---
function revealElements() {
    var reveals = document.querySelectorAll('.gallery-item, .card, .expert-row');
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        if (elementTop < windowHeight - 50) {
            reveals[i].classList.add('active');
            reveals[i].classList.add('reveal');
        }
    }
}

// --- 4. DATA INITIALIZATION (Updated with Profile Images) ---
function initializeData() {
    if(!localStorage.getItem('lysian_data')) {
        const dummyData = {
            construction: [
                { 
                    name: "The Grand Oberoi", 
                    type: "Hotel", 
                    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600",
                    budget: "₹60 Crores",
                    rating: "5.0",
                    arch: "Ar. Rahul Mehra",
                    interior: "Sana Khan",
                    furn: "Lysian Woodworks"
                },
                { 
                    name: "White Pearl Villa", 
                    type: "Luxury", 
                    img: "https://images.unsplash.com/photo-1600596542815-27bfefd0c3c6?w=600",
                    budget: "₹5.5 Crores",
                    rating: "4.9",
                    arch: "Ar. Aryan M.",
                    interior: "Lysian Design",
                    furn: "Italian Imports"
                },
                { 
                    name: "City Smart Home", 
                    type: "Mid", 
                    img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?w=600",
                    budget: "₹80 Lakhs",
                    rating: "4.7",
                    arch: "Civil Eng. Amit",
                    interior: "Self Design",
                    furn: "Local Teak"
                }
            ],
            shop: [
                { name: "Velvet Lounge Chair", cat: "Sofa", price: "25000", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600" },
                { name: "Golden Palm Lamp", cat: "Decor", price: "8000", img: "https://images.unsplash.com/photo-1513506003011-3871122ce9cb?w=600" }
            ],
            // UPDATED EXPERTS DATA
            experts: [
                { 
                    name: "Ar. Rahul Mehra", 
                    role: "Chief Architect",
                    profileImg: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&auto=format&fit=crop&q=60",
                    portfolio: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600"] 
                },
                { 
                    name: "Ar. Aryan M.", 
                    role: "Senior Designer",
                    profileImg: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&auto=format&fit=crop&q=60",
                    portfolio: ["https://images.unsplash.com/photo-1600596542815-27bfefd0c3c6?w=600"] 
                },
                { 
                    name: "Sana Khan", 
                    role: "Head of Interiors", 
                    profileImg: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60",
                    portfolio: ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"] 
                }
            ]
        };
        localStorage.setItem('lysian_data', JSON.stringify(dummyData));
    }
}

// --- 5. CONSTRUCTION PAGE LOGIC ---
function loadConstruction() {
    const data = JSON.parse(localStorage.getItem('lysian_data'));
    const container = document.getElementById('construction-container');
    container.innerHTML = '';

    data.construction.forEach(item => {
        container.innerHTML += `
            <div class="card project-item reveal" data-type="${item.type}">
                <img src="${item.img}" alt="${item.name}">
                <div class="card-info">
                    
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                        <span class="card-tag" style="margin:0; color:#d4af37;">${item.type}</span>
                        <span style="color:#f1c40f; font-weight:bold;"><i class="fas fa-star"></i> ${item.rating || '4.5'}</span>
                    </div>

                    <h3>${item.name}</h3>
                    
                    <p style="color:#222; font-weight:bold; font-size:1.1rem; margin-bottom:10px;">
                        Budget: <span style="color:#d4af37;">${item.budget || 'On Request'}</span>
                    </p>

                    <div style="background:#f9f9f9; padding:10px; border-radius:10px; text-align:left; font-size:0.8rem; color:#555;">
                        <p><b>Architect:</b> ${item.arch || 'Lysian Team'}</p>
                        <p><b>Interior:</b> ${item.interior || 'Lysian Design'}</p>
                    </div>

                    <button class="filter-btn active" style="width:100%; margin-top:15px; background:#222; color:white;" 
                            onclick="goToExpert('${item.arch}')">
                        View Lead Expert
                    </button>
                </div>
            </div>
        `;
    });
}

// --- 6. REDIRECT LOGIC ---
function goToExpert(expertName) {
    if(!expertName || expertName === 'Lysian Team') {
        alert("Expert profile not available for this project.");
        return;
    }
    localStorage.setItem('redirect_expert', expertName);
    window.location.href = 'experts.html';
}

function checkRedirectRequest() {
    const expertName = localStorage.getItem('redirect_expert');
    if (expertName) {
        const data = JSON.parse(localStorage.getItem('lysian_data'));
        const index = data.experts.findIndex(e => e.name === expertName);
        if (index !== -1) {
            setTimeout(() => {
                openPortfolio(index);
            }, 500);
        } else {
            alert("Expert Profile: " + expertName + " not found in database.");
        }
        localStorage.removeItem('redirect_expert');
    }
}

// --- 7. LOAD EXPERTS (NEW PROFESSIONAL CARD DESIGN) ---
function loadExperts() {
    const data = JSON.parse(localStorage.getItem('lysian_data'));
    const container = document.getElementById('expert-container');
    container.innerHTML = '';

    data.experts.forEach((expert, index) => {
        // Updated to use CARD layout instead of row
        container.innerHTML += `
            <div class="card expert-card reveal" onclick="openPortfolio(${index})" style="cursor:pointer;">
                <img src="${expert.profileImg || 'https://via.placeholder.com/300'}" alt="${expert.name}" style="height: 350px; object-fit: cover;">
                
                <div class="card-info">
                    <p style="color:#d4af37; font-weight:600; letter-spacing:1px; margin-bottom:5px; text-transform:uppercase; font-size:0.8rem;">
                        ${expert.role}
                    </p>
                    <h3 style="font-size:1.5rem; margin-bottom:15px;">${expert.name}</h3>
                    
                    <button class="filter-btn" style="width:100%; background:#222; color:white; border:none;">
                        View Portfolio
                    </button>
                </div>
            </div>`;
    });
}

// --- 8. SHOP & PORTFOLIO MODAL ---
function loadShop() { /* Placeholder */ }

function openPortfolio(index) {
    const data = JSON.parse(localStorage.getItem('lysian_data'));
    const expert = data.experts[index];
    document.getElementById('modal-name').innerText = expert.name;
    document.getElementById('modal-role').innerText = expert.role;
    const gallery = document.getElementById('modal-gallery-grid');
    gallery.innerHTML = '';
    
    // Set class to gallery-grid so it respects the mobile 2-column layout
    gallery.className = 'gallery-grid';
    
    expert.portfolio.forEach(img => {
        gallery.innerHTML += `
            <div class="gallery-item">
                <img src="${img.trim()}" style="height:200px; cursor:pointer;" onclick="window.open(this.src)">
            </div>`;
    });
    document.getElementById('portfolio-modal').style.display = 'flex';
}

// --- FILTER LOGIC ---
function filterProjects(filter) {
    const items = document.querySelectorAll('.project-item');
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    items.forEach(item => {
        const type = item.getAttribute('data-type');
        if (filter === 'all' || type === filter) item.style.display = 'block';
        else item.style.display = 'none';
    });
}

// --- 9. ADMIN PANEL (Updated for Expert) ---
function openAdminPanel() {
    if(!document.getElementById('admin-modal-injected')) {
        const adminHTML = `
            <div id="admin-modal-injected" class="modal-overlay" style="display:flex;">
                <div class="modal-content">
                    <span class="close-modal" onclick="document.getElementById('admin-modal-injected').remove()">&times;</span>
                    <h2>Admin Control</h2>
                    <div style="display:flex; gap:10px; margin-bottom:20px;">
                        <button onclick="showForm('f-const')" class="filter-btn">Project</button>
                        <button onclick="showForm('f-exp')" class="filter-btn">Expert</button>
                    </div>
                    
                    <form id="f-const" class="admin-form" onsubmit="saveData(event, 'construction')">
                        <input id="ac-name" placeholder="Project Name" required>
                        <input id="ac-img" placeholder="Image URL" required>
                        <select id="ac-type">
                            <option value="Hotel">Hotel</option>
                            <option value="Luxury">Luxury Villa</option>
                            <option value="Mid">Mid Range</option>
                        </select>
                        <input id="ac-budget" placeholder="Budget (e.g. ₹5 Cr)">
                        <input id="ac-rating" placeholder="Rating (e.g. 4.8)">
                        
                        <input id="ac-arch" placeholder="Architect Name (Must match Expert List)">
                        <input id="ac-int" placeholder="Interior By">
                        <input id="ac-furn" placeholder="Furniture By">
                        
                        <button class="btn-gold" style="width:100%">Add Project</button>
                    </form>

                    <form id="f-exp" class="admin-form" style="display:none;" onsubmit="saveData(event, 'experts')">
                        <input id="ae-name" placeholder="Name" required>
                        <input id="ae-role" placeholder="Role (Caption)" required>
                        <input id="ae-profile" placeholder="Profile Photo URL" required>
                        <textarea id="ae-port" placeholder="Portfolio Image URLs (comma separated)"></textarea>
                        <button class="btn-gold" style="width:100%">Add Expert</button>
                    </form>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', adminHTML);
    }
}

function showForm(id) {
    document.querySelectorAll('.admin-form').forEach(f => f.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function saveData(e, type) {
    e.preventDefault();
    let data = JSON.parse(localStorage.getItem('lysian_data'));

    if(type === 'construction') {
        data.construction.push({
            name: document.getElementById('ac-name').value,
            img: document.getElementById('ac-img').value,
            type: document.getElementById('ac-type').value,
            budget: document.getElementById('ac-budget').value,
            rating: document.getElementById('ac-rating').value,
            arch: document.getElementById('ac-arch').value,
            interior: document.getElementById('ac-int').value,
            furn: document.getElementById('ac-furn').value
        });
    } else if(type === 'experts') {
        // Saving New Expert Data
        data.experts.push({
            name: document.getElementById('ae-name').value,
            role: document.getElementById('ae-role').value,
            profileImg: document.getElementById('ae-profile').value,
            portfolio: document.getElementById('ae-port').value.split(',')
        });
    }

    localStorage.setItem('lysian_data', JSON.stringify(data));
    alert("Saved Successfully!");
    location.reload();
}